/**
 * View and like counts for a whole page of film tiles in one lookup, instead of one request per tile.
 * A film can be known by an older id, so each id is mapped to its current one before the lookup.
 * The database and id mapping are passed in, which lets this run and be tested on its own.
 */
const MAX_IDS = 600;

async function loadCounters(rawIds, { resolveId, findRatings, viewerId = '' }) {
  const list = Array.isArray(rawIds) ? rawIds : [];
  const ids = [...new Set(list.map((x) => String(x || '').trim()).filter((x) => x && x.length <= 300))].slice(0, MAX_IDS);
  if (!ids.length) return {};

  const canonical = new Map();
  await Promise.all(ids.map(async (id) => {
    let current = id;
    try { current = (await resolveId(id)) || id; } catch (_) { current = id; }
    canonical.set(id, current);
  }));

  const docs = await findRatings([...new Set([...canonical.values(), ...ids])]);
  const byId = new Map(docs.map((doc) => [doc.postId, doc]));

  const items = {};
  for (const id of ids) {
    const current = canonical.get(id) || id;
    const doc = byId.get(current) || (current !== id ? byId.get(id) : null);
    const vote = viewerId && doc?.votes ? doc.votes[viewerId] : null;
    items[id] = {
      postId: current,
      views: Math.max(0, Number(doc?.views || 0)),
      likes: Math.max(0, Number(doc?.like || 0)),
      myVote: vote === 'like' || vote === 'dislike' ? vote : null,
    };
  }
  return items;
}

module.exports = { loadCounters, MAX_IDS };
