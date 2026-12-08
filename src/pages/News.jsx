import YouTubeVideo from '../components/YouTubeVideo';
import { Fragment } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useState } from 'react';
import { useScrollTopOnOpen } from '../hooks/useScrollTopOnOpen';
import { useSite } from '../context/SiteContext';
import { useContent } from '../context/ContentContext';
import { toLocalDigits } from '../utils/digits';
import en from '../i18n/en/news.json';
import km from '../i18n/km/news.json';

export default function News() {
  const { lang, to } = useSite();
  const t = lang === 'km' ? km : en;
  const items = useContent().news;
  const [page, setPage] = useState(1);
  const [params, setParams] = useSearchParams();
  const [openId, setOpenId] = useState(() => { const n = Number(params.get('open')); return Number.isInteger(n) && n >= 0 && n < items.length && params.get('open') !== null ? n : -1; });
  useScrollTopOnOpen(openId);
  const size = 3;
  const news = items.map((x, i) => ({ ...x, open: () => setOpenId(i) })).slice((page - 1) * size, page * size);
  const pages = Array.from({ length: Math.ceil(items.length / size) }, (_, i) => {
    const on = i + 1 === page;
    return { label: toLocalDigits(i + 1, lang), on: on ? 'page' : 'false', bg: on ? '#FFC53D' : 'var(--surface)', fg: on ? '#07142B' : 'var(--text)', pick: () => { setPage(i + 1); window.scrollTo(0, 0); } };
  });
  const isList = openId < 0 || items.length === 0;
  const isDetail = !isList;
  const cur = items[openId] || items[0];
  const close = () => { setOpenId(-1); if (params.has('open')) setParams({}, { replace: true }); };

  return (
    <>
      <main style={{ padding: "28px 24px 32px" }}>
        {isList && (
          <>
            <div style={{ maxWidth: "1160px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "32px" }}>
              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                <Link to={to("/")} style={{ alignSelf: "flex-start", display: "inline-flex", alignItems: "center", minHeight: "44px", fontWeight: "700" }}>
                  {t.home}
                </Link>
                <h1 className="lv6">
                  {t.allNews}
                </h1>
                <p style={{ margin: "0", fontSize: "17px", lineHeight: "1.8", color: "var(--muted)" }}>
                  {t.newsFromJciToulKork}
                </p>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(min(320px,100%),1fr))", gap: "24px" }}>
                {news.map((n, i) => (
                  <Fragment key={i}>
                    <article className="lift" style={{ display: "flex", flexDirection: "column", background: "var(--surface)", border: "1px solid var(--line)", borderRadius: "20px", overflow: "hidden" }}>
                      <img loading="lazy" decoding="async" src={n.img} alt="" style={{ display: "block", width: "100%", height: "210px", objectFit: "cover" }} />
                      <div style={{ display: "flex", flexDirection: "column", gap: "8px", padding: "18px", flex: "1" }}>
                        <div style={{ fontSize: "14px", lineHeight: "1.6", color: "var(--muted)" }}>
                          {n.date}
                        </div>
                        <h2 style={{ margin: "0", fontSize: "19px", lineHeight: "1.6", color: "var(--text)" }}>
                          {n.title}
                        </h2>
                        <p style={{ margin: "0", lineHeight: "1.7", color: "var(--muted)" }}>
                          {n.excerpt}
                        </p>
                        <button type="button" onClick={n.open} style={{ marginTop: "auto", alignSelf: "flex-start", minHeight: "44px", padding: "0", border: "0", background: "none", font: "inherit", fontWeight: "700", color: "#0B5FD0", cursor: "pointer" }}>
                          {t.readMore}
                        </button>
                      </div>
                    </article>
                  </Fragment>
                ))}
              </div>
              <nav aria-label={t.newsPages} style={{ display: "flex", justifyContent: "center", gap: "8px" }}>
                {pages.map((pg, i) => (
                  <Fragment key={i}>
                    <button type="button" onClick={pg.pick} aria-current={pg.on} style={{ minHeight: "44px", minWidth: "44px", padding: "0 14px", borderRadius: "8px", border: "1px solid var(--line)", font: "inherit", fontWeight: "700", cursor: "pointer", background: pg.bg, color: pg.fg }}>
                      {pg.label}
                    </button>
                  </Fragment>
                ))}
              </nav>
              {items.some((n) => n.illustration) && (
                <p style={{ margin: "0", textAlign: "center", fontSize: "13px", color: "var(--muted)" }}>
                  {t.placeholderIllustration}
                </p>
              )}
            </div>
          </>
        )}
        {isDetail && (
          <>
            <article style={{ maxWidth: "820px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "18px" }}>
              <button type="button" onClick={close} style={{ alignSelf: "flex-start", minHeight: "44px", minWidth: "44px", padding: "0 14px", borderRadius: "8px", border: "1px solid var(--line)", font: "inherit", fontWeight: "700", cursor: "pointer", background: "var(--surface)", color: "var(--text)" }}>
                {t.allNews2}
              </button>
              <div style={{ color: "var(--muted)", lineHeight: "1.6" }}>
                {cur.date}
              </div>
              <h1 style={{ margin: "0", fontSize: "clamp(28px,4vw,40px)", lineHeight: "1.4", fontWeight: "800", color: "var(--text)" }}>
                {cur.title}
              </h1>
              <img src={cur.img} alt="" loading="lazy" decoding="async" style={{ display: "block", width: "100%", height: "auto", maxHeight: "420px", objectFit: "cover", borderRadius: "20px" }} />
              {cur.illustration && (
                <div style={{ fontSize: "13px", color: "var(--muted)" }}>
                  {t.placeholderIllustration}
                </div>
              )}
              {cur.paragraphs.map((paragraph, i) => (
                <p key={i} style={{ margin: "0", fontSize: "17px", lineHeight: "1.9", color: "var(--text)" }}>
                  {paragraph}
                </p>
              ))}
              {cur.video && <YouTubeVideo url={cur.video} title={cur.title} />}
              {cur.url && (
                <a href={cur.url} target="_blank" rel="noopener" style={{ fontWeight: "700", minHeight: "44px", display: "inline-flex", alignItems: "center" }}>
                  {t.readTheOriginalReport}{" "}{cur.src}{" ↗"}
                </a>
              )}
            </article>
          </>
        )}
      </main>
    </>
  );
}
