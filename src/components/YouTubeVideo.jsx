import { useState } from 'react';
import { useSite } from '../context/SiteContext';
import { youtubeId } from '../utils/youtube';

const TEXT = { en: { play: 'Play video', video: 'Video' }, km: { play: 'ចាក់វីដេអូ', video: 'វីដេអូ' } };

/**
 * A YouTube video from its address. Shows the video's picture with a play button, and loads YouTube's player
 * (the no-cookie one) only when it is clicked, so the page stays fast and YouTube sees nothing until then.
 */
export default function YouTubeVideo({ url, title }) {
  const { lang } = useSite();
  const t = TEXT[lang] || TEXT.en;
  const id = youtubeId(url);
  const [playing, setPlaying] = useState(false);
  if (!id) return null;
  const frame = { position: 'relative', width: '100%', aspectRatio: '16 / 9', borderRadius: 16, overflow: 'hidden', background: '#000' };

  return (
    <div style={frame}>
      {playing ? (
        <iframe title={title || t.video} src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; picture-in-picture" allowFullScreen
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', border: 0 }} />
      ) : (
        <button type="button" onClick={() => setPlaying(true)} aria-label={`${t.play}${title ? `: ${title}` : ''}`}
          style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', padding: 0, border: 0, cursor: 'pointer', background: '#000' }}>
          <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" loading="lazy" decoding="async" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block', opacity: 0.9 }} />
          <span aria-hidden="true" style={{ position: 'absolute', left: '50%', top: '50%', transform: 'translate(-50%,-50%)', width: 72, height: 50, borderRadius: 14, background: '#FF0033', display: 'grid', placeItems: 'center' }}>
            <svg width="26" height="26" viewBox="0 0 24 24" fill="#fff"><path d="M8 5v14l11-7z" /></svg>
          </span>
        </button>
      )}
    </div>
  );
}
