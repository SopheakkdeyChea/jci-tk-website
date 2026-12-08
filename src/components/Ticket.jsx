import { useEffect, useState } from 'react';
import { drawTicket } from '../utils/ticket';

/**
 * The ticket shown after registering: a picture drawn in the browser, with a Save button.
 * On a phone the share sheet offers "Save Image"; elsewhere the picture is downloaded.
 * `t` is the register.json wording; `event` has title, when and venue; `reference` can be empty.
 */
export default function Ticket({ t, event, name, reference }) {
  const [state, setState] = useState({ url: '', blob: null, failed: false });
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    let url = '';
    let cancelled = false;
    const family = getComputedStyle(document.querySelector('.site') || document.body).fontFamily || 'sans-serif';
    drawTicket({
      family,
      fields: { title: event.title, when: event.when, venue: event.venue, name, reference },
      labels: { ticket: t.ticketEvent, when: t.ticketWhen, where: t.ticketWhere, name: t.ticketName, reference: t.ticketReference, show: t.ticketShow },
    }).then((blob) => {
      if (cancelled) return;
      if (!blob) return setState({ url: '', blob: null, failed: true });
      url = URL.createObjectURL(blob);
      setState({ url, blob, failed: false });
    }).catch(() => !cancelled && setState({ url: '', blob: null, failed: true }));
    return () => { cancelled = true; if (url) URL.revokeObjectURL(url); };
  }, [event.title, event.when, event.venue, name, reference, t]);

  const filename = `JCI-ticket${reference ? `-${reference}` : ''}.png`;

  async function save() {
    const file = new File([state.blob], filename, { type: 'image/png' });
    try {
      if (navigator.canShare?.({ files: [file] })) {
        await navigator.share({ files: [file], title: event.title });
        setSaved(true);
        return;
      }
    } catch (e) {
      if (e?.name === 'AbortError') return; // closed the share sheet
    }
    const link = document.createElement('a');
    link.href = state.url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setSaved(true);
  }

  if (state.failed) return <p style={{ margin: 0, color: 'var(--muted)', lineHeight: 1.7 }}>{t.ticketFailed}</p>;
  if (!state.url) return <p role="status" style={{ margin: 0, color: 'var(--muted)' }}>{t.makingTicket}</p>;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14, width: '100%' }}>
      <img src={state.url} alt={t.ticketAlt} style={{ display: 'block', width: '100%', maxWidth: 380, height: 'auto', borderRadius: 16, boxShadow: '0 12px 32px rgba(7,20,43,.16)' }} />
      <button type="button" onClick={save}
        style={{ minHeight: 52, padding: '0 28px', border: 0, borderRadius: 12, background: '#FFC53D', color: '#07142B', font: 'inherit', fontWeight: 800, fontSize: 16, cursor: 'pointer' }}>
        {saved ? t.ticketSaved : t.saveTicket}
      </button>
      <p style={{ margin: 0, fontSize: 13, lineHeight: 1.7, color: 'var(--muted)', textAlign: 'center', maxWidth: 380 }}>{t.pressHold}</p>
    </div>
  );
}
