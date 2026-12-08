/** A one-event calendar file (.ics) that opens in Apple, Google and Outlook calendars. Times are local to Cambodia. */
const pad = (n) => String(n).padStart(2, '0');
const escapeText = (s) => String(s).replace(/\\/g, '\\\\').replace(/\r?\n/g, '\\n').replace(/[,;]/g, (c) => `\\${c}`);

export const EVENT_HOURS = 2; // the admin stores a start time only, so a calendar entry lasts two hours

export function buildIcs({ id, title, date, time, venue, url }) {
  const [y, m, d] = date.split('-').map(Number);
  const stamp = new Date().toISOString().replace(/[-:]|\.\d{3}/g, '');
  const lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//JCI Toul Kork//Website//EN', 'CALSCALE:GREGORIAN',
    // Cambodia has no daylight saving, so the zone is one fixed offset
    'BEGIN:VTIMEZONE', 'TZID:Asia/Phnom_Penh', 'BEGIN:STANDARD', 'DTSTART:19700101T000000', 'TZOFFSETFROM:+0700', 'TZOFFSETTO:+0700', 'TZNAME:ICT', 'END:STANDARD', 'END:VTIMEZONE',
    'BEGIN:VEVENT',
    `UID:event-${id ?? date}@jci-toulkork`, `DTSTAMP:${stamp}`];
  if (time) {
    const [h, min] = time.split(':').map(Number);
    const end = new Date(y, m - 1, d, h + EVENT_HOURS, min);
    lines.push(`DTSTART;TZID=Asia/Phnom_Penh:${y}${pad(m)}${pad(d)}T${pad(h)}${pad(min)}00`,
      `DTEND;TZID=Asia/Phnom_Penh:${end.getFullYear()}${pad(end.getMonth() + 1)}${pad(end.getDate())}T${pad(end.getHours())}${pad(end.getMinutes())}00`);
  } else {
    const next = new Date(y, m - 1, d + 1);
    lines.push(`DTSTART;VALUE=DATE:${y}${pad(m)}${pad(d)}`, `DTEND;VALUE=DATE:${next.getFullYear()}${pad(next.getMonth() + 1)}${pad(next.getDate())}`);
  }
  lines.push(`SUMMARY:${escapeText(title)}`);
  if (venue) lines.push(`LOCATION:${escapeText(venue)}`);
  if (url) lines.push(`URL:${url}`);
  lines.push('END:VEVENT', 'END:VCALENDAR');
  return lines.join('\r\n');
}

export function downloadIcs(event) {
  const blob = new Blob([buildIcs(event)], { type: 'text/calendar;charset=utf-8' });
  const href = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = href;
  link.download = 'jci-toul-kork-event.ics';
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(href), 1000);
}

/** The venue's map: the admin's own link, or a search for the venue name. Empty when there is neither. */
export const mapLink = (mapUrl, venue) => mapUrl || (venue ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(venue)}` : '');
