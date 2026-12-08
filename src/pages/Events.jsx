import { Fragment } from 'react';
import { Link } from 'react-router-dom';
import { useSite } from '../context/SiteContext';
import { useContent } from '../context/ContentContext';
import { usePagedFilter } from '../hooks/usePagedFilter';
import { useState } from 'react';
import EventDetails from '../components/EventDetails';
import Lightbox from '../components/Lightbox';
import { downloadIcs, mapLink } from '../utils/calendar';
import { srcSet } from '../utils/images';
import en from '../i18n/en/events.json';
import km from '../i18n/km/events.json';

export default function Events() {
  const { lang, to } = useSite();
  const t = lang === 'km' ? km : en;
  const all = useContent().events;
  const [tab, setTab] = useState('upcoming');
  const [album, setAlbum] = useState(null); // { event, index }: the photo viewer
  const [open, setOpen] = useState(null); // the event whose details are open
  const list = usePagedFilter(all[tab], 6, lang);
  const { items: events, empty, pages, paged, atFirst, atLast, goPrev, goNext } = list;
  const upcoming = tab === 'upcoming';
  const past = tab === 'past';
  const showTab = (next) => () => { setTab(next); list.reset(); };
  const showUpcoming = showTab('upcoming');
  const showPast = showTab('past');
  const emptyText = all[tab].length === 0 ? t.noUpcoming : t.noneInCategory;
  const [on_all, on_training, on_members, on_community, on_business, on_international] =
    ['all', 'training', 'members', 'community', 'business', 'international'].map((k) => list.category === k);
  const [pick_all, pick_training, pick_members, pick_community, pick_business, pick_international] =
    ['all', 'training', 'members', 'community', 'business', 'international'].map((k) => () => list.setCategory(k));

  return (
    <>
      <main style={{ padding: "28px 24px 32px" }}>
        <div style={{ maxWidth: "1160px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "28px" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            <Link to={to("/")} style={{ alignSelf: "flex-start", display: "inline-flex", alignItems: "center", minHeight: "44px", fontWeight: "700" }}>
              {t.home}
            </Link>
            <h1 className="lv7">
              {t.allEvents}
            </h1>
            <p style={{ margin: "0", maxWidth: "620px", fontSize: "17px", lineHeight: "1.8", color: "var(--muted)" }}>
              {t.trainingsMeetingsAndCommunityProjects}
            </p>
          </div>
          <div role="group" aria-label={t.chooseUpcomingOrPastEvents} style={{ alignSelf: "flex-start", display: "flex", flexWrap: "wrap", padding: "3px", borderRadius: "12px", background: "var(--tint2)" }}>
            <button className="tab" type="button" aria-pressed={upcoming} onClick={showUpcoming}>
              {t.upcoming}
            </button>
            <button className="tab" type="button" aria-pressed={past} onClick={showPast}>
              {t.pastEvents}
            </button>
          </div>
          <div role="group" aria-label={t.filterByCategory} style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
            <button className="chip" type="button" aria-pressed={on_all} onClick={pick_all}>
              {t.all}
            </button>
            <button className="chip" type="button" aria-pressed={on_training} onClick={pick_training}>
              {t.training}
            </button>
            <button className="chip" type="button" aria-pressed={on_members} onClick={pick_members}>
              {t.members}
            </button>
            <button className="chip" type="button" aria-pressed={on_community} onClick={pick_community}>
              {t.community}
            </button>
            <button className="chip" type="button" aria-pressed={on_business} onClick={pick_business}>
              {t.business}
            </button>
            <button className="chip" type="button" aria-pressed={on_international} onClick={pick_international}>
              {t.international}
            </button>
          </div>
          <div className="evgrid">
            {events.map((ev, i) => (
              <Fragment key={i}>
                <article className="lift" style={{ display: "flex", flexDirection: "column", background: "var(--surface)", border: "1px solid var(--line)", borderRadius: "16px", overflow: "hidden" }}>
                  <div style={{ position: "relative", height: "200px", background: "var(--ph)", color: "var(--ph-text)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "14px" }}>
                    {ev.image ? <img loading="lazy" decoding="async" src={ev.image} srcSet={srcSet(ev.image)} sizes="(min-width: 780px) 370px, 100vw" alt={ev.title} style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "contain" }} /> : t.eventPhoto}
                    <div style={{ position: "absolute", left: "14px", top: "14px", width: "64px", padding: "8px 0", borderRadius: "12px", background: "#FFFFFF", color: "#07142B", display: "flex", flexDirection: "column", alignItems: "center", fontWeight: "800", lineHeight: "1.4" }}>
                      <span style={{ fontSize: "18px" }}>
                        {ev.d}
                      </span>
                      <span style={{ fontSize: "12px" }}>
                        {ev.m}
                      </span>
                    </div>
                  </div>
                  <div style={{ flex: "1", display: "flex", flexDirection: "column", gap: "10px", padding: "20px" }}>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                      <div style={{ padding: "4px 12px", borderRadius: "8px", background: "var(--tint)", color: "var(--tint-text)", fontSize: "13px", fontWeight: "700" }}>
                        {ev.label}
                      </div>
                      {ev.sample && (
                        <>
                          <div style={{ padding: "3px 12px", borderRadius: "8px", border: "1px dashed var(--line)", color: "var(--muted)", fontSize: "13px", fontWeight: "700" }}>
                            {t.sample}
                          </div>
                        </>
                      )}
                    </div>
                    <h2 style={{ margin: "0", fontSize: "20px", lineHeight: "1.5", color: "var(--text)" }}>
                      {ev.title}
                    </h2>
                    <div style={{ fontSize: "15px", lineHeight: "1.7", color: "var(--muted)" }}>
                      {ev.meta}
                    </div>
                    {ev.about && (
                      <p style={{ margin: "0", fontSize: "15px", lineHeight: "1.7", color: "var(--muted)", display: "-webkit-box", WebkitLineClamp: 3, WebkitBoxOrient: "vertical", overflow: "hidden" }}>{ev.about}</p>
                    )}
                    {upcoming && (
                      <>
                        {ev.full ? (
                          <div style={{ fontSize: "14px", fontWeight: "700", color: "#B42318" }}>{t.full}</div>
                        ) : ev.spotsLeft !== null && (
                          <div style={{ fontSize: "14px", fontWeight: "700", color: ev.spotsLeft <= 5 ? "#B54708" : "var(--muted)" }}>{ev.spotsLeft} {ev.spotsLeft === 1 ? t.spotLeft : t.spotsLeft}</div>
                        )}
                        <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "0 18px" }}>
                          <button type="button" className="textlink" onClick={() => setOpen(ev)}>{t.details}</button>
                          <button type="button" className="textlink" onClick={() => downloadIcs(ev)}>{t.addToCalendar}</button>
                          {mapLink(ev.mapUrl, ev.venue) && (
                            <a className="textlink" href={mapLink(ev.mapUrl, ev.venue)} target="_blank" rel="noopener noreferrer">{t.map}</a>
                          )}
                        </div>
                      </>
                    )}
                    <div style={{ marginTop: "auto", paddingTop: "8px", display: "flex" }}>
                      {upcoming && ev.full && (
                        <div style={{ flex: "1", display: "inline-flex", alignItems: "center", justifyContent: "center", minHeight: "48px", borderRadius: "12px", border: "1.5px solid var(--line)", color: "var(--muted)", fontWeight: "700", fontSize: "15px" }}>
                          {t.full}
                        </div>
                      )}
                      {upcoming && !ev.full && (
                        <>
                          <Link to={ev.id ? `${to("/register")}?event=${ev.id}` : to("/register")} style={{ flex: "1", display: "inline-flex", alignItems: "center", justifyContent: "center", minHeight: "48px", borderRadius: "12px", background: "#FFC53D", color: "#07142B", fontWeight: "800", fontSize: "15px" }}>
                            {t.register}
                          </Link>
                        </>
                      )}
                      {past && (
                        <>
                          {ev.hasUrl && (
                            <>
                              <a href={ev.url} target="_blank" rel="noopener" style={{ flex: "1", display: "inline-flex", alignItems: "center", justifyContent: "center", minHeight: "48px", borderRadius: "12px", border: "1.5px solid var(--line)", color: "var(--text)", fontWeight: "700", fontSize: "15px" }}>
                                {t.readTheNews}
                              </a>
                            </>
                          )}
                          <button type="button" onClick={() => setOpen(ev)} style={{ flex: "1", minHeight: "48px", borderRadius: "12px", border: "1.5px solid var(--line)", background: "transparent", color: "var(--text)", font: "inherit", fontWeight: "700", fontSize: "15px", cursor: "pointer", marginLeft: ev.hasUrl ? "10px" : "0" }}>
                            {ev.photos.length > 0 ? `${t.detailsAndPhotos} (${ev.photos.length})` : t.details}
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                </article>
              </Fragment>
            ))}
          </div>
          {empty && (
            <>
              <p style={{ margin: "0", padding: "40px 20px", textAlign: "center", border: "1px dashed var(--line)", borderRadius: "16px", color: "var(--muted)" }}>
                {emptyText}
              </p>
            </>
          )}
          {paged && (
            <>
              <nav aria-label={t.eventPages} style={{ display: "flex", flexWrap: "wrap", gap: "8px", justifyContent: "center", paddingTop: "8px" }}>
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
          {open && !album && (
            <EventDetails event={open} upcoming={upcoming} t={t} registerTo={open.id ? `${to("/register")}?event=${open.id}` : to("/register")}
              onPhoto={(index) => setAlbum({ event: open, index })} onClose={() => setOpen(null)} />
          )}
          {album && (
            <Lightbox photos={album.event.photos} index={album.index} title={album.event.title}
              labels={{ close: t.close, previous: t.previousPhoto, next: t.nextPhoto }}
              onIndex={(index) => setAlbum({ ...album, index })} onClose={() => setAlbum(null)} />
          )}
          <p style={{ margin: "0", fontSize: "14px", color: "var(--muted)" }}>
            {t.eventsMarkedSampleAreDummy}
          </p>
        </div>
      </main>
    </>
  );
}
