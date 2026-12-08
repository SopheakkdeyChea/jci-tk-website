import YouTubeVideo from '../components/YouTubeVideo';
import { Fragment } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useState } from 'react';
import { useScrollTopOnOpen } from '../hooks/useScrollTopOnOpen';
import { useSite } from '../context/SiteContext';
import { useContent } from '../context/ContentContext';
import { usePagedFilter } from '../hooks/usePagedFilter';
import en from '../i18n/en/projects.json';
import km from '../i18n/km/projects.json';

export default function Projects() {
  const { lang, to } = useSite();
  const t = lang === 'km' ? km : en;
  const all = useContent().projects;
  const [params, setParams] = useSearchParams();
  const [openId, setOpenId] = useState(() => { const n = Number(params.get('open')); return Number.isInteger(n) && n >= 0 && n < all.length && params.get('open') !== null ? n : -1; });
  useScrollTopOnOpen(openId);
  const list = usePagedFilter(all.map((p, id) => ({ ...p, open: () => setOpenId(id) })), 6, lang);
  const { items: projects, empty, pages, paged, atFirst, atLast, goPrev, goNext } = list;
  const isList = openId < 0 || all.length === 0;
  const isDetail = !isList;
  const cur = all[openId] || all[0];
  const close = () => { setOpenId(-1); if (params.has('open')) setParams({}, { replace: true }); };
  const [on_all, on_training, on_community, on_business, on_international] =
    ['all', 'training', 'community', 'business', 'international'].map((k) => list.category === k);
  const [pick_all, pick_training, pick_community, pick_business, pick_international] =
    ['all', 'training', 'community', 'business', 'international'].map((k) => () => list.setCategory(k));

  return (
    <>
      <main style={{ padding: "28px 24px 32px" }}>
        <div style={{ maxWidth: "1160px", margin: "0 auto" }}>
          {isList && (
            <>
              <div style={{ display: "flex", flexDirection: "column", gap: "28px" }}>
                <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                  <Link to={to("/")} style={{ alignSelf: "flex-start", display: "inline-flex", alignItems: "center", minHeight: "44px", fontWeight: "700" }}>
                    {t.home}
                  </Link>
                  <h1 className="lv7">
                    {t.allProjects}
                  </h1>
                  <p style={{ margin: "0", maxWidth: "620px", fontSize: "17px", lineHeight: "1.8", color: "var(--muted)" }}>
                    {t.communityTrainingBusinessAndInternational}
                  </p>
                </div>
                <div role="group" aria-label={t.filterByArea} style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
                  <button className="chip" type="button" aria-pressed={on_all} onClick={pick_all}>
                    {t.all}
                  </button>
                  <button className="chip" type="button" aria-pressed={on_training} onClick={pick_training}>
                    {t.individualDevelopment}
                  </button>
                  <button className="chip" type="button" aria-pressed={on_community} onClick={pick_community}>
                    {t.communityImpact}
                  </button>
                  <button className="chip" type="button" aria-pressed={on_business} onClick={pick_business}>
                    {t.business}
                  </button>
                  <button className="chip" type="button" aria-pressed={on_international} onClick={pick_international}>
                    {t.international}
                  </button>
                </div>
                <div className="evgrid">
                  {projects.map((pr, i) => (
                    <Fragment key={i}>
                      <article className="lift" style={{ display: "flex", flexDirection: "column", background: "var(--surface)", border: "1px solid var(--line)", borderRadius: "16px", overflow: "hidden" }}>
                        <img loading="lazy" decoding="async" src={pr.img} alt="" style={{ display: "block", width: "100%", height: "220px", objectFit: "cover" }} />
                        <div style={{ flex: "1", display: "flex", flexDirection: "column", gap: "10px", padding: "20px" }}>
                          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                            <div style={{ padding: "4px 12px", borderRadius: "8px", background: "var(--tint)", color: "var(--tint-text)", fontSize: "13px", fontWeight: "700" }}>
                              {pr.label}
                            </div>
                            {pr.sample && (
                              <>
                                <div style={{ padding: "3px 12px", borderRadius: "8px", border: "1px dashed var(--line)", color: "var(--muted)", fontSize: "13px", fontWeight: "700" }}>
                                  {t.sample}
                                </div>
                              </>
                            )}
                          </div>
                          <h2 style={{ margin: "0", fontSize: "20px", lineHeight: "1.5", color: "var(--text)" }}>
                            {pr.title}
                          </h2>
                          <p style={{ margin: "0", fontSize: "15px", lineHeight: "1.7", color: "var(--muted)" }}>
                            {pr.short}
                          </p>
                          <div style={{ marginTop: "auto", paddingTop: "8px", display: "flex" }}>
                            <button type="button" onClick={pr.open} style={{ flex: "1", minHeight: "48px", borderRadius: "12px", border: "1.5px solid var(--line)", background: "transparent", color: "var(--text)", font: "inherit", fontWeight: "700", fontSize: "15px", cursor: "pointer" }}>
                              {t.viewProject}
                            </button>
                          </div>
                        </div>
                      </article>
                    </Fragment>
                  ))}
                </div>
                {empty && (
                  <>
                    <p style={{ margin: "0", padding: "40px 20px", textAlign: "center", border: "1px dashed var(--line)", borderRadius: "16px", color: "var(--muted)" }}>
                      {t.noProjectsInThisArea}
                    </p>
                  </>
                )}
                {paged && (
                  <>
                    <nav aria-label={t.projectPages} style={{ display: "flex", flexWrap: "wrap", gap: "8px", justifyContent: "center", paddingTop: "8px" }}>
                      <button className="pg" type="button" disabled={atFirst} onClick={goPrev}>
                        {t.previous}
                      </button>
                      {pages.map((pg, i) => (
                        <Fragment key={i}>
                          <button className="pg" type="button" aria-current={pg.current} onClick={pg.go}>
                            {pg.label}
                          </button>
                        </Fragment>
                      ))}
                      <button className="pg" type="button" disabled={atLast} onClick={goNext}>
                        {t.next}
                      </button>
                    </nav>
                  </>
                )}
                <p style={{ margin: "0", fontSize: "14px", color: "var(--muted)" }}>
                  {t.projectsMarkedSampleAreDummy}
                </p>
              </div>
            </>
          )}
          {isDetail && (
            <>
              <article style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
                <button type="button" onClick={close} style={{ alignSelf: "flex-start", minHeight: "44px", padding: "0", border: "0", background: "transparent", color: "var(--tint-text)", font: "inherit", fontWeight: "700", cursor: "pointer" }}>
                  {t.allProjects2}
                </button>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                  <div style={{ padding: "4px 12px", borderRadius: "8px", background: "var(--tint)", color: "var(--tint-text)", fontSize: "13px", fontWeight: "700" }}>
                    {cur.label}
                  </div>
                  {cur.sample && (
                    <>
                      <div style={{ padding: "3px 12px", borderRadius: "8px", border: "1px dashed var(--line)", color: "var(--muted)", fontSize: "13px", fontWeight: "700" }}>
                        {t.sample}
                      </div>
                    </>
                  )}
                </div>
                <h1 className="lv7">
                  {cur.title}
                </h1>
                <img src={cur.img} alt="" loading="lazy" decoding="async" style={{ display: "block", width: "100%", height: "clamp(220px,34vw,440px)", objectFit: "cover", borderRadius: "20px" }} />
                <div className="detail">
                  <div style={{ flex: "2 1 440px", display: "flex", flexDirection: "column", gap: "16px" }}>
                    <h2 style={{ margin: "0", fontSize: "24px", lineHeight: "1.5", color: "var(--text)" }}>
                      {t.aboutThisProject}
                    </h2>
                    <p style={{ margin: "0", fontSize: "17px", lineHeight: "1.8", fontWeight: "700", color: "var(--text)" }}>
                      {cur.short}
                    </p>
                    <p style={{ margin: "0", fontSize: "17px", lineHeight: "1.8", color: "var(--muted)" }}>
                      {cur.body}
                    </p>
                    {cur.video && <YouTubeVideo url={cur.video} title={cur.title} />}
                    {cur.sample && (
                      <>
                        <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                          <h2 style={{ margin: "8px 0 0", fontSize: "24px", lineHeight: "1.5", color: "var(--text)" }}>
                            {t.objectives}
                          </h2>
                          <ul style={{ margin: "0", paddingLeft: "20px", fontSize: "16px", lineHeight: "2", color: "var(--muted)" }}>
                            <li>
                              {t.objective1}
                            </li>
                            <li>
                              {t.objective2}
                            </li>
                            <li>
                              {t.objective3}
                            </li>
                          </ul>
                        </div>
                      </>
                    )}
                  </div>
                  <aside style={{ flex: "1 1 280px", boxSizing: "border-box", background: "var(--surface)", border: "1px solid var(--line)", borderRadius: "16px", padding: "22px 22px 24px", display: "flex", flexDirection: "column" }}>
                    <h2 style={{ margin: "0 0 10px", fontSize: "19px", color: "var(--text)" }}>
                      {t.projectDetails}
                    </h2>
                    <div style={{ display: "flex", flexDirection: "column", gap: "2px", padding: "14px 0", borderTop: "1px solid var(--line)" }}>
                      <div style={{ fontSize: "13px", color: "var(--muted)" }}>
                        {t.area}
                      </div>
                      <div style={{ fontSize: "16px", lineHeight: "1.6", fontWeight: "700", color: "var(--text)" }}>
                        {cur.label}
                      </div>
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", gap: "2px", padding: "14px 0", borderTop: "1px solid var(--line)" }}>
                      <div style={{ fontSize: "13px", color: "var(--muted)" }}>
                        {t.status}
                      </div>
                      <div style={{ fontSize: "16px", lineHeight: "1.6", fontWeight: "700", color: "var(--text)" }}>
                        {cur.status}
                      </div>
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", gap: "2px", padding: "14px 0", borderTop: "1px solid var(--line)" }}>
                      <div style={{ fontSize: "13px", color: "var(--muted)" }}>
                        {t.date}
                      </div>
                      <div style={{ fontSize: "16px", lineHeight: "1.6", fontWeight: "700", color: "var(--text)" }}>
                        {cur.date}
                      </div>
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", gap: "2px", padding: "14px 0", borderTop: "1px solid var(--line)" }}>
                      <div style={{ fontSize: "13px", color: "var(--muted)" }}>
                        {t.location}
                      </div>
                      <div style={{ fontSize: "16px", lineHeight: "1.6", fontWeight: "700", color: "var(--text)" }}>
                        {cur.place}
                      </div>
                    </div>
                    {cur.sample && (
                      <>
                        <Link to={to("/")} style={{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: "50px", marginTop: "8px", borderRadius: "12px", background: "#FFC53D", color: "#07142B", fontWeight: "800" }}>
                          {t.joinThisProject}
                        </Link>
                      </>
                    )}
                    {cur.hasUrl && (
                      <>
                        <a href={cur.url} target="_blank" rel="noopener" style={{ display: "flex", alignItems: "center", justifyContent: "center", minHeight: "50px", marginTop: "8px", borderRadius: "12px", border: "1.5px solid var(--line)", color: "var(--text)", fontWeight: "700" }}>
                          {t.readTheNews}
                        </a>
                      </>
                    )}
                  </aside>
                </div>
              </article>
            </>
          )}
        </div>
      </main>
    </>
  );
}
