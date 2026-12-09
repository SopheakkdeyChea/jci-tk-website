import { trackClick } from '../utils/track';

const BASE = import.meta.env.VITE_API_URL;

// Assumed endpoint names: change them to match your Django REST Framework URLs.
const ENDPOINTS = {
  register: '/api/event-registrations/',
  join: '/api/membership-applications/',
  sponsor: '/api/sponsor-enquiries/',
  contact: '/api/contact-messages/',
};

/** Returns { preview: true } when no API is configured, so nothing is sent. */
export async function submitForm(kind, data) {
  if (!BASE) return { preview: true };
  // A form with a picture is sent as multipart (the browser sets its Content-Type); the others as JSON.
  const hasFile = Object.values(data).some((value) => value instanceof File);
  const body = hasFile ? Object.entries(data).reduce((form, [key, value]) => (form.append(key, value), form), new FormData()) : JSON.stringify(data);
  const response = await fetch(BASE.replace(/\/$/, '') + ENDPOINTS[kind], {
    method: 'POST',
    headers: hasFile ? {} : { 'Content-Type': 'application/json' },
    body,
  });
  if (!response.ok) {
    const failure = new Error(`Request failed: ${response.status}`);
    failure.body = await response.json().catch(() => ({})); // field messages from the server, when it sent any
    throw failure;
  }
  trackClick(`form-${kind}`); // counts a sent form, nothing of what was typed
  const answer = await response.json().catch(() => ({}));
  return { preview: false, reference: typeof answer.reference === 'string' ? answer.reference : '' };
}
