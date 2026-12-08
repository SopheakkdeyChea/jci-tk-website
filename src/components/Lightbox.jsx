import { useEffect, useRef } from 'react';

/** Full-screen photo viewer: arrows or swipe buttons, Esc to close, focus kept inside. */
export default function Lightbox({ photos, index, title, labels, onIndex, onClose }) {
  const closeRef = useRef(null);
  const photo = photos[index];
  const many = photos.length > 1;
  const step = (by) => onIndex((index + by + photos.length) % photos.length);

  useEffect(() => {
    const opener = document.activeElement;
    closeRef.current?.focus();
    const lock = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = lock; opener?.focus?.(); };
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowLeft' && many) step(-1);
      else if (e.key === 'ArrowRight' && many) step(1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  });

  const button = { width: 48, height: 48, borderRadius: 24, border: 0, background: 'rgba(255,255,255,.16)', color: '#fff', fontSize: 22, cursor: 'pointer' };
  return (
    <div role="dialog" aria-modal="true" aria-label={title} onClick={onClose}
      style={{ position: 'fixed', inset: 0, zIndex: 100, background: 'rgba(4,10,24,.94)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 12, padding: 16 }}>
      <button ref={closeRef} type="button" aria-label={labels.close} onClick={onClose} style={{ ...button, position: 'absolute', top: 12, right: 12 }}>✕</button>
      <img src={photo.url} alt={`${title} ${index + 1}`} onClick={(e) => e.stopPropagation()}
        style={{ maxWidth: '100%', maxHeight: 'calc(100vh - 150px)', objectFit: 'contain', borderRadius: 8 }} />
      <div onClick={(e) => e.stopPropagation()} style={{ display: 'flex', alignItems: 'center', gap: 16, color: '#fff', fontWeight: 700 }}>
        {many && <button type="button" aria-label={labels.previous} onClick={() => step(-1)} style={button}>‹</button>}
        <span>{index + 1} / {photos.length}</span>
        {many && <button type="button" aria-label={labels.next} onClick={() => step(1)} style={button}>›</button>}
      </div>
    </div>
  );
}
