/**
 * Visitors' countries reach the analytics in many spellings: "UK", "GBR", "England", "Cote d'Ivoire".
 * These helpers turn them into one country, so the same place is never counted twice.
 */
const countries = require('world-countries');

const UNKNOWN_VALUES = new Set(['', 'unknown', 'xx', 'zz', 'a1', 'a2', 'o1', 't1', 'n a', 'na', 'null', 'undefined']);
const BY_ALIAS = new Map();
const BY_CODE = new Map();

function normalizeLookupKey(value = '') {
  return String(value ?? '')
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim()
    .replace(/\s+/g, ' ');
}

function flagFromCountryCode(value = '') {
  const code = String(value || '').trim().toUpperCase();
  if (!/^[A-Z]{2}$/.test(code) || !BY_CODE.has(code)) return '';
  return code
    .split('')
    .map((character) => String.fromCodePoint(0x1f1e6 + character.charCodeAt(0) - 65))
    .join('');
}

function registerAlias(alias, country) {
  const key = normalizeLookupKey(alias);
  if (key && !UNKNOWN_VALUES.has(key)) BY_ALIAS.set(key, country);
}

countries.forEach((entry) => {
  const country = Object.freeze({
    countryCode: String(entry.cca2 || '').toUpperCase(),
    countryName: String(entry.name?.common || entry.cca2 || '').trim(),
    alpha3: String(entry.cca3 || '').toUpperCase(),
  });
  if (!country.countryCode) return;
  BY_CODE.set(country.countryCode, country);
  [
    country.countryCode,
    country.alpha3,
    entry.name?.common,
    entry.name?.official,
    ...(Array.isArray(entry.altSpellings) ? entry.altSpellings : []),
    entry.demonyms?.eng?.f,
    entry.demonyms?.eng?.m,
  ].forEach((alias) => registerAlias(alias, country));
});

[
  ['US', ['America', 'American', 'USA', 'U.S.', 'U.S.A.', 'United States of America']],
  ['GB', ['UK', 'U.K.', 'Britain', 'Great Britain', 'England']],
  ['AE', ['UAE', 'U.A.E.']],
  ['CI', ["Cote d'Ivoire", 'Ivory Coast']],
  ['CD', ['Congo DRC', 'Democratic Republic of Congo', 'Congo Democratic Republic']],
].forEach(([code, aliases]) => {
  const country = BY_CODE.get(code);
  if (country) aliases.forEach((alias) => registerAlias(alias, country));
});

function normalizeCountry(value) {
  const key = normalizeLookupKey(value);
  if (!key || UNKNOWN_VALUES.has(key)) return null;
  const match = BY_ALIAS.get(key);
  if (!match) return null;
  return {
    countryCode: match.countryCode,
    countryName: match.countryName,
    flag: flagFromCountryCode(match.countryCode),
  };
}

function normalizeCountryFields(countryCode, countryName) {
  // A code field is unambiguous: NA is Namibia, not the free-text 'N/A'.
  const code = String(countryCode || '').trim().toUpperCase();
  const exact = BY_CODE.get(code);
  if (exact) return { countryCode: code, countryName: exact.countryName, flag: flagFromCountryCode(code) };
  return normalizeCountry(countryCode) || normalizeCountry(countryName) || null;
}

function countryGroupingKey(value) {
  const country = typeof value === 'object' && value
    ? normalizeCountryFields(value.countryCode || value.code, value.countryName || value.country || value.label)
    : normalizeCountry(value);
  return country ? `cc:${country.countryCode}` : '';
}

module.exports = {
  countryGroupingKey,
  flagFromCountryCode,
  normalizeCountry,
  normalizeCountryFields,
  normalizeLookupKey,
};
