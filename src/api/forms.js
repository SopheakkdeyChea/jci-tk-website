const BASE = import.meta.env.VITE_API_URL;

// Assumed endpoint names: change them to match your Django REST Framework URLs.
const ENDPOINTS = {
  register: '/api/event-registrations/',
  join: '/api/membership-applications/',
  sponsor: '/api/sponsor-enquiries/',
};

/** Returns { preview: true } when no API is configured, so nothing is sent. */
export async function submitForm(kind, data) {
  if (!BASE) return { preview: true };
  const response = await fetch(BASE.replace(/\/$/, '') + ENDPOINTS[kind], {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!response.ok) throw new Error(`Request failed: ${response.status}`);
  return { preview: false };
}
