// Dates are stored as "YYYY-MM-DD" strings (what <input type="date"> produces).
// They are parsed by hand rather than with `new Date(string)`, which treats
// that format as UTC midnight and can shift the day in western time zones.

const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

export function parseDate(value) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value || '');
  if (!match) return null;
  return { year: Number(match[1]), month: Number(match[2]) - 1, day: Number(match[3]) };
}

/** "15 October 2026", or '' if the value isn't a valid date. */
export function formatDate(value) {
  const d = parseDate(value);
  return d ? `${d.day} ${MONTHS[d.month]} ${d.year}` : '';
}

/** Short pieces for a calendar-style badge: { day: '15', month: 'Oct' }. */
export function dateBadge(value) {
  const d = parseDate(value);
  return d ? { day: String(d.day), month: MONTHS[d.month].slice(0, 3) } : null;
}

/**
 * Human-readable range matching how dates are written elsewhere on the site:
 *   "15 October 2026"                  (start only, or same day)
 *   "15–22 October 2026"               (same month)
 *   "28 October – 3 November 2026"     (same year)
 *   "28 December 2026 – 3 January 2027"
 */
export function formatDateRange(start, end) {
  const s = parseDate(start);
  const e = parseDate(end);
  if (!s) return '';
  if (!e || (s.year === e.year && s.month === e.month && s.day === e.day)) return formatDate(start);
  if (s.year === e.year && s.month === e.month) return `${s.day}–${e.day} ${MONTHS[s.month]} ${s.year}`;
  if (s.year === e.year) return `${s.day} ${MONTHS[s.month]} – ${e.day} ${MONTHS[e.month]} ${e.year}`;
  return `${formatDate(start)} – ${formatDate(end)}`;
}

/** Today's date as "YYYY-MM-DD" in the viewer's local time zone. */
export function todayString() {
  const now = new Date();
  const pad = (n) => String(n).padStart(2, '0');
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
}
