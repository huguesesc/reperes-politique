// Diagnostic éditorial hors ligne ; ni sélection de source ni règle de score.
import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

const allowedLocator = raw => {
  if (typeof raw !== 'string' || !/^https?:\/\//i.test(raw) || /\s/.test(raw)) return false;
  try {
    const u = new URL(raw);
    return Boolean(u.hostname) && !u.username && !u.password;
  } catch { return false; }
};
const add = (map, key, value) => map.set(key, [...(map.get(key) ?? []), value]);

export function auditSourceProvenance(sources, register, positions) {
  const issues = [], sourceIds = new Map(), reviewIds = new Map(), sourceUrls = new Map(), reviewUrls = new Map();
  function index(rows, ids, urls, table) {
    for (const [index, row] of rows.entries()) {
      if (!row || typeof row.id !== 'string' || !row.id.trim() || row.id !== row.id.trim()) {
        issues.push({code: 'invalid_id', table, index}); continue;
      }
      add(ids, row.id, row);
      if (allowedLocator(row.url)) add(urls, row.url, row);
      else issues.push({code: 'invalid_url', table, id: row.id});
    }
    for (const [id, rows] of ids) if (rows.length > 1) issues.push({code: 'duplicate_id', table, id});
  }
  index(sources, sourceIds, sourceUrls, 'source');
  index(register, reviewIds, reviewUrls, 'review');
  const matches = {exactIdAndUrl:0, sameIdConflictOrInvalid:0, ambiguousId:0, locatorOnly:0,
    ambiguousLocatorOnly:0, noReviewMatch:0, invalidSource:0};
  const sourceMatches = [];
  for (const s of sources) {
    let kind;
    if (!s || !sourceIds.has(s.id)) kind = 'invalidSource';
    else if (sourceIds.get(s.id).length !== 1 || (reviewIds.get(s.id)?.length ?? 0) > 1) kind = 'ambiguousId';
    else if (reviewIds.has(s.id)) {
      if (allowedLocator(s.url) && reviewIds.get(s.id)[0].url === s.url) kind = 'exactIdAndUrl';
      else {
        kind = 'sameIdConflictOrInvalid';
        issues.push({code:'same_id_locator_conflict', id:s.id});
      }
    } else if (!allowedLocator(s.url)) kind = 'invalidSource';
    else {
      const n = reviewUrls.get(s.url)?.length ?? 0;
      kind = n === 0 ? 'noReviewMatch' : n === 1 ? 'locatorOnly' : 'ambiguousLocatorOnly';
    }
    matches[kind]++;
    sourceMatches.push({id:s?.id ?? null, kind});
  }
  let repeatedIds = 0, repeatedLocators = 0;
  for (const [index, p] of positions.entries()) {
    if (!Array.isArray(p?.sourceIds)) { issues.push({code:'invalid_source_ids', index}); continue; }
    const ids = new Set(), urls = new Set();
    let repeatedId = false, repeatedLocator = false;
    for (const id of p.sourceIds) {
      if (ids.has(id)) { repeatedId = true; continue; }
      ids.add(id);
      const rows = sourceIds.get(id);
      if (!rows) { issues.push({code:'unresolved_reference', index, id}); continue; }
      if (rows.length !== 1 || !allowedLocator(rows[0].url)) continue;
      const url = rows[0].url;
      if (urls.has(url)) repeatedLocator = true;
      urls.add(url);
    }
    if (repeatedId) repeatedIds++;
    if (repeatedLocator) repeatedLocators++;
  }
  return {summary:{sources:sources.length, register:register.length, positions:positions.length, matches,
    uniqueSourceLocators:sourceUrls.size,
    sharedSourceLocatorGroups:[...sourceUrls.values()].filter(rs => new Set(rs.map(r => r.id)).size > 1).length,
    positionsWithRepeatedId:repeatedIds, positionsWithDistinctIdsSharingLocator:repeatedLocators,
    structuralErrors:issues.length}, issues, sourceMatches};
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const load = name => JSON.parse(readFileSync(new URL('../src/data/' + name + '.json', import.meta.url), 'utf8'));
  const party = load('corpus'), campaign = load('campaigns');
  const result = auditSourceProvenance([...party.sources, ...campaign.sources], load('source-review'),
    [...party.positions, ...campaign.positions]);
  console.log(JSON.stringify(process.argv.includes('--details') ? result : result.summary, null, 2));
  if (result.issues.length) process.exitCode = 1;
}
