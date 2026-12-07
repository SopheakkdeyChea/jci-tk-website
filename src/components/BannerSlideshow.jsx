import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useSite } from '../context/SiteContext';

const EVERY = 6000;

/** The home page banner. Moves by itself, stops while a visitor points at it, and never moves for "reduce motion". */
export default function BannerSlideshow({ banners, heading, labels }) {
  const { to } = useSite();
  const [now, setNow] = useState(0);
  const hold = useRef(0); // do not move before this time
  const touch = useRef(null);
  const count = banners.length;
  const index = Math.min(now, count - 1);

  useEffect(() => {
    if (count < 2 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const timer = setInterval(() => {
      if (Date.now() >= hold.current && !document.hidden) setNow((n) => (n + 1) % count);
    }, EVERY);
    return () => clearInterval(timer);
  }, [count]);

  const go = (step) => { hold.current = Date.now() + 10000; setNow((index + step + count) % count); };
  const stop = () => { hold.current = Infinity; };
  const resume = () => { hold.current = Date.now() + 2000; };

  const onTouchEnd = (e) => {
    const start = touch.current;
    touch.current = null;
    if (start === null) return;
    const dx = e.changedTouches[0].clientX - start;
    if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
    else hold.current = Date.now() + 10000;
  };

  return (
    <section className="bhero" aria-roledescription="carousel" aria-label={heading}
      onMouseEnter={stop} onMouseLeave={resume} onFocus={stop} onBlur={resume}
      onTouchStart={(e) => { touch.current = e.touches[0].clientX; }} onTouchEnd={onTouchEnd}>
      <h1 className="sr-only">{heading}</h1>
      <div className="bstage" aria-live={hold.current === Infinity ? 'polite' : 'off'}>
        {banners.map((b, i) => {
          const on = i === index;
          const hasText = b.title || b.subtitle || (b.button && b.link);
          const action = b.button && b.link && (b.external
            ? <a className="bbtn" href={b.link} target="_blank" rel="noopener noreferrer">{b.button}</a>
            : <Link className="bbtn" to={to(b.link)}>{b.button}</Link>);
          if (b.style === 'spotlight') {
            return (
              <div key={b.id} className={on ? 'bslide spot on' : 'bslide spot'} aria-hidden={!on}
                role="group" aria-roledescription="slide" aria-label={`${i + 1} / ${count}`}>
                <div className="bspot">
                  <div className="bspot-text">
                    {b.title && <div className="btitle">{b.title}</div>}
                    {b.subtitle && <p className="bsub">{b.subtitle}</p>}
                    {action}
                  </div>
                  <div className={`bspot-pic n${Math.min(b.images.length, 3)}`}>
                    {b.images.slice(0, 3).map((src, k) => (
                      <img key={src} src={src} alt={k === 0 ? (b.title || '') : ''} loading={i === 0 ? 'eager' : 'lazy'} fetchPriority={i === 0 ? 'high' : undefined} decoding="async" />
                    ))}
                  </div>
                </div>
              </div>
            );
          }
          if (b.style === 'rings') {
            return (
              <div key={b.id} className={on ? 'bslide ring on' : 'bslide ring'} aria-hidden={!on}
                role="group" aria-roledescription="slide" aria-label={`${i + 1} / ${count}`}>
                <div className="bring">
                  <div className="bring-pic">
                    <img src={b.image} alt={b.title || ''} loading={i === 0 ? 'eager' : 'lazy'} fetchPriority={i === 0 ? 'high' : undefined} decoding="async" />
                  </div>
                  <div className="bring-text">
                    {b.title && <div className="btitle">{b.title}</div>}
                    {b.subtitle && <p className="bsub">{b.subtitle}</p>}
                    {action}
                  </div>
                </div>
              </div>
            );
          }
          return (
            <div key={b.id} className={on ? 'bslide on' : 'bslide'} aria-hidden={!on}
              role="group" aria-roledescription="slide" aria-label={`${i + 1} / ${count}`}>
              <div className="bpic">
                <img className="bimg" src={b.image} alt={b.title || ''}
                  style={{ objectPosition: `${b.focus} center`, transformOrigin: `${b.focus} center` }}
                  loading={i === 0 ? 'eager' : 'lazy'} fetchPriority={i === 0 ? 'high' : undefined} decoding="async" />
              </div>
              {hasText && (
                <div className="bcap">
                  <div className="bcap-text">
                    {b.title && <div className="btitle">{b.title}</div>}
                    {b.subtitle && <p className="bsub">{b.subtitle}</p>}
                  </div>
                  {action}
                </div>
              )}
            </div>
          );
        })}
      </div>
      {count > 1 && (
        <>
          <button type="button" className="bnav prev" aria-label={labels.prev} onClick={() => go(-1)}>‹</button>
          <button type="button" className="bnav next" aria-label={labels.next} onClick={() => go(1)}>›</button>
          <div className="bdots">
            {banners.map((b, i) => (
              <button key={b.id} type="button" aria-label={`${labels.slide} ${i + 1}`} aria-current={i === index}
                onClick={() => { hold.current = Date.now() + 10000; setNow(i); }} />
            ))}
          </div>
        </>
      )}
    </section>
  );
}
