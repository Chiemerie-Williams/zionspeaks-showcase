const assert = require('node:assert/strict');
const test = require('node:test');

const { loadCounters, MAX_IDS } = require('../samples/batch-counters.js');
const { getBibleMeta, normalizeBookName, resolveChapter } = require('../samples/bible-reference.js');
const { countryGroupingKey, normalizeCountry, normalizeCountryFields } = require('../samples/country-normalization.js');

test('different spellings become one country', () => {
  for (const name of ['UK', 'GBR', 'Great Britain', 'england', 'United Kingdom']) assert.equal(countryGroupingKey(name), 'cc:GB');
  assert.equal(normalizeCountry("Côte d'Ivoire").countryCode, 'CI');
  assert.equal(normalizeCountry('Nigeria').flag, '🇳🇬');
});

test('unknown places stay unknown', () => {
  for (const value of ['', null, 'unknown', 'N/A', 'Atlantis']) assert.equal(normalizeCountry(value), null);
});

test('the code NA means Namibia, but the text N/A does not', () => {
  assert.equal(normalizeCountryFields('NA', '').countryName, 'Namibia');
  assert.equal(normalizeCountryFields('', 'N/A'), null);
});

test('Bible books are recognised in common forms', () => {
  assert.equal(normalizeBookName(' psalm '), 'Psalms');
  assert.equal(normalizeBookName('1. Samuel'), '1 Samuel');
  assert.equal(normalizeBookName('song  of solomon'), 'Song of Solomon');
  assert.equal(normalizeBookName('Not a book'), '');
  assert.equal(getBibleMeta().books.length, 66);
});

test('a chapter must exist in its book', () => {
  assert.deepEqual(resolveChapter('John', '3'), { ok: true, book: 'John', chapter: 3 });
  assert.equal(resolveChapter('Jude', 2).ok, false);
  assert.equal(resolveChapter('John', 0).ok, false);
});

test('a page of tiles uses one lookup, and old ids still work', async () => {
  let lookups = 0;
  const items = await loadCounters(['old-id', 'film-2', 'film-2', ''], {
    viewerId: 'viewer',
    resolveId: async (id) => (id === 'old-id' ? 'film-1' : id),
    findRatings: async () => {
      lookups += 1;
      return [{ postId: 'film-1', views: 12, like: 3, votes: { viewer: 'like' } }];
    },
  });
  assert.equal(lookups, 1);
  assert.deepEqual(items['old-id'], { postId: 'film-1', views: 12, likes: 3, myVote: 'like' });
  assert.deepEqual(items['film-2'], { postId: 'film-2', views: 0, likes: 0, myVote: null });
});

test('a failed id mapping does not break the page, and requests are capped', async () => {
  const ids = Array.from({ length: MAX_IDS + 50 }, (_, i) => `film-${i}`);
  const items = await loadCounters(ids, { resolveId: async () => { throw new Error('offline'); }, findRatings: async () => [] });
  assert.equal(Object.keys(items).length, MAX_IDS);
  assert.deepEqual(await loadCounters(null, {}), {});
});
