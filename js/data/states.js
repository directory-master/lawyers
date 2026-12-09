// States the directory serves, in rollout order.
//
// `code`  — lowercase URL prefix (/ga/, /sc/). A live URL key: never change one.
// `abbr`  — USPS abbreviation as it appears in scraped addresses ("…, SC 29401").
// `zip`   — valid ZIP range for the state, so a 5 digit street number never
//           becomes a bogus ZIP page.
// `live`  — true once the state has listings AND its law facts module
//           (scripts/states/<code>.mjs). The importer accepts rows for every
//           state listed here; the generator only builds pages for live ones.
//
// Rollout plan (Dec 2026): GA, then SC, NC and the rest of the South, back to
// AL, then north.
export const STATES = [
  { code: 'ga', abbr: 'GA', name: 'Georgia',        zip: /^(3[01]\d{3}|39[89]\d{2})$/, live: true },
  { code: 'sc', abbr: 'SC', name: 'South Carolina', zip: /^29\d{3}$/,                  live: false },
  { code: 'nc', abbr: 'NC', name: 'North Carolina', zip: /^(2[78]\d{3})$/,             live: false },
  { code: 'tn', abbr: 'TN', name: 'Tennessee',      zip: /^(37\d{3}|38[0-5]\d{2})$/,     live: false },
  { code: 'fl', abbr: 'FL', name: 'Florida',        zip: /^(3[2-4]\d{3})$/,            live: false },
  { code: 'ms', abbr: 'MS', name: 'Mississippi',    zip: /^(38[6-9]\d{2}|39[0-7]\d{2})$/, live: false },
  { code: 'la', abbr: 'LA', name: 'Louisiana',      zip: /^(70\d{3}|71[0-5]\d{2})$/,     live: false },
  { code: 'al', abbr: 'AL', name: 'Alabama',        zip: /^(3[56]\d{3})$/,             live: false },
];

export const STATE_BY_ABBR = Object.fromEntries(STATES.map(s => [s.abbr, s]));
export const STATE_BY_CODE = Object.fromEntries(STATES.map(s => [s.code, s]));
const BY_NAME = Object.fromEntries(STATES.map(s => [s.name.toLowerCase(), s]));

// "123 Main St, Greenville, SC 29601" → STATES entry for SC, or null.
// Accepts the abbreviation or the full name in the last address segment.
export function stateOfAddress(addr) {
  const last = String(addr || '').split(',').pop().trim();
  const ab = (last.match(/^([A-Z]{2})\b/) || [])[1];
  if (ab && STATE_BY_ABBR[ab]) return STATE_BY_ABBR[ab];
  const name = last.replace(/\s*\d{5}(-\d{4})?\s*$/, '').trim().toLowerCase();
  return BY_NAME[name] || null;
}
