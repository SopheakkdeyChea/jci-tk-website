import { Fragment } from 'react';
import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { useSite } from '../context/SiteContext';
import { useContent } from '../context/ContentContext';
import SponsorLogo from '../components/SponsorLogo';
import BannerSlideshow from '../components/BannerSlideshow';
import { toLocalDigits } from '../utils/digits';
import Loader from '../components/Loader';
import { UpcomingEvents, FeaturedProjects, LatestNews } from '../components/HomeHighlights';
import en from '../i18n/en/home.json';
import km from '../i18n/km/home.json';

function SponsorGroup({ title, list, width, height }) {
  if (list.length === 0) return null;
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14, minWidth: 0, maxWidth: "100%" }}>
      <h3 style={{ margin: 0, fontSize: 15, lineHeight: 1.6, fontWeight: 700, color: "var(--muted)" }}>{title}</h3>
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 14 }}>
        {list.map((sponsor) => (
          <div key={sponsor.name} style={{ width, maxWidth: "100%", height, boxSizing: "border-box", padding: 14, background: "#fff", border: "1px solid var(--line)", borderRadius: 18, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <SponsorLogo sponsor={sponsor} />
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Home() {
  const { lang, to } = useSite();
  const t = lang === 'km' ? km : en;
  const { homeBoard: everyone, sponsors, stats, banners, events } = useContent();
  const next = events?.upcoming?.find((e) => !e.sample);
  const stat = (key, designed) => (stats ? toLocalDigits(stats[key], lang) : designed);
  const tier = (name) => sponsors.filter((s) => s.tier === name);
  const [page, setPage] = useState(0);
  const [loading, setLoading] = useState(true);

  // short loading screen on the home page only (0.1 s, as designed)
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 100);
    return () => clearTimeout(timer);
  }, []);

  const pageCount = Math.max(1, Math.ceil(everyone.length / 4));
  const start = Math.max(0, Math.min(page * 4, everyone.length - 4));
  const members = everyone.slice(start, start + 4);
  const move = (step) => () => setPage((current) => (current + step + pageCount) % pageCount);
  const boardPrev = move(-1);
  const boardNext = move(1);
  const boardCount = `${toLocalDigits(page + 1, lang)} / ${toLocalDigits(pageCount, lang)}`;

  return (
    <>
      {banners.length > 0 ? (
        <BannerSlideshow banners={banners} heading={`${t.youngLeader} ${t.createsHistory}`}
          labels={lang === 'km' ? { prev: 'មុន', next: 'បន្ទាប់', slide: 'ផ្ទាំង' } : { prev: 'Previous banner', next: 'Next banner', slide: 'Banner' }} />
      ) : (
      <section className="hero">
        <img src="/images/hero.jpg" alt={t.jciToulKorkMembersGroup} />
        <div className="hero-text" style={{ display: "flex", flexDirection: "column", justifyContent: "center" }}>
          <div className="lockup">
            <img src="/images/star.png" alt="" width={359} height={347} />
            <h1 className="lv1">
              <span className="h-big">
                {t.youngLeader}
              </span>
              <span className="h-small mark">
                {t.createsHistory}
              </span>
            </h1>
          </div>
          <p className="hero-sub">
            {t.forYoungActiveCitizensAged}
          </p>
          <div className="hero-cta">
            <Link className="hbtn1" to={to("/join")}>
              {t.becomeMember}
            </Link>
            <Link className="hbtn2" to={to("/events")}>
              {t.ourEvents}
            </Link>
          </div>
        </div>
      </section>
      )}
      {next && (
        <div className="nextev">
          <div className="nextev-in">
            <div className="nextev-date" aria-hidden="true"><small>{next.m}</small><b>{next.d}</b></div>
            <div className="nextev-main">
              <span className="nextev-tag">{lang === 'km' ? 'កម្មវិធីបន្ទាប់' : 'Next event'}</span>
              <span className="nextev-title">{next.title}</span>
              {next.meta && <span className="nextev-meta">{next.meta}</span>}
            </div>
            <Link className="nextev-go" to={`${to('/register')}?event=${next.id}`}>
              {lang === 'km' ? 'ចុះឈ្មោះ' : 'Register'} →
            </Link>
          </div>
        </div>
      )}
      <section className="stats-wrap" style={{ padding: "0 24px" }}>
        <div className="statbar" style={{ maxWidth: "1160px", margin: "0 auto" }}>
          <div className="stat">
            <div style={{ fontSize: "52px", lineHeight: "1.1", fontWeight: "800", letterSpacing: "-0.04em", color: "#0B5FD0" }}>
              {stat('members', t.n80)}
            </div>
            <div style={{ fontSize: "16px", lineHeight: "1.5", fontWeight: "600" }}>
              {t.members}
            </div>
          </div>
          <div className="stat">
            <div style={{ fontSize: "52px", lineHeight: "1.1", fontWeight: "800", letterSpacing: "-0.04em", color: "#0B5FD0" }}>
              {stat('projects', t.n20)}
            </div>
            <div style={{ fontSize: "16px", lineHeight: "1.5", fontWeight: "600" }}>
              {t.projects}
            </div>
          </div>
          <div className="stat">
            <div style={{ fontSize: "52px", lineHeight: "1.1", fontWeight: "800", letterSpacing: "-0.04em", color: "#0B5FD0" }}>
              {stat('events', t.n50)}
            </div>
            <div style={{ fontSize: "16px", lineHeight: "1.5", fontWeight: "600" }}>
              {t.eventsThisYear}
            </div>
          </div>
          <div className="stat">
            <div style={{ fontSize: "52px", lineHeight: "1.1", fontWeight: "800", letterSpacing: "-0.04em", color: "#0B5FD0" }}>
              {stat('partners', t.n10)}
            </div>
            <div style={{ fontSize: "16px", lineHeight: "1.5", fontWeight: "600" }}>
              {t.partners}
            </div>
          </div>
        </div>
      </section>
      <section id="about" style={{ padding: "40px 24px 24px" }}>
        <div style={{ maxWidth: "1160px", margin: "0 auto", display: "flex", flexWrap: "wrap", gap: "56px" }}>
          <div style={{ flex: "2 1 340px", display: "flex", flexDirection: "column", gap: "18px" }}>
            <h2 className="lv2">
              {t.aboutUs}
            </h2>
            <h3 className="lv3">
              {t.developingLeadersForAChanging}
            </h3>
            <p style={{ margin: "0", fontSize: "17px", lineHeight: "1.8", color: "var(--muted)" }}>
              {t.ourMissionAsPartOf}
            </p>
            <Link to={to("/about")} style={{ alignSelf: "flex-start", display: "inline-flex", alignItems: "center", minHeight: "44px", fontWeight: "700" }}>
              {t.moreAboutUs}
            </Link>
          </div>
          <div style={{ flex: "3 1 460px" }}>
            <div style={{ display: "flex", gap: "28px", padding: "16px 0", borderTop: "1px solid var(--line)" }}>
              <div style={{ minWidth: "32px", fontSize: "16px", fontWeight: "800", color: "var(--gold)" }}>
                {t.n01}
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                <h3 style={{ margin: "0", fontSize: "21px", lineHeight: "1.5", color: "var(--text)" }}>
                  {t.individualDevelopment}
                </h3>
                <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.7", color: "var(--muted)" }}>
                  {t.trainingInSpeakingLeadershipAnd}
                </p>
              </div>
            </div>
            <div style={{ display: "flex", gap: "28px", padding: "16px 0", borderTop: "1px solid var(--line)" }}>
              <div style={{ minWidth: "32px", fontSize: "16px", fontWeight: "800", color: "var(--gold)" }}>
                {t.n02}
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                <h3 style={{ margin: "0", fontSize: "21px", lineHeight: "1.5", color: "var(--text)" }}>
                  {t.communityImpact}
                </h3>
                <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.7", color: "var(--muted)" }}>
                  {t.projectsThatAnswerRealNeeds}
                </p>
              </div>
            </div>
            <div style={{ display: "flex", gap: "28px", padding: "16px 0", borderTop: "1px solid var(--line)" }}>
              <div style={{ minWidth: "32px", fontSize: "16px", fontWeight: "800", color: "var(--gold)" }}>
                {t.n03}
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                <h3 style={{ margin: "0", fontSize: "21px", lineHeight: "1.5", color: "var(--text)" }}>
                  {t.businessEntrepreneurship}
                </h3>
                <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.7", color: "var(--muted)" }}>
                  {t.networkingAndLearningForFounders}
                </p>
              </div>
            </div>
            <div style={{ display: "flex", gap: "28px", padding: "16px 0", borderTop: "1px solid var(--line)" }}>
              <div style={{ minWidth: "32px", fontSize: "16px", fontWeight: "800", color: "var(--gold)" }}>
                {t.n04}
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                <h3 style={{ margin: "0", fontSize: "21px", lineHeight: "1.5", color: "var(--text)" }}>
                  {t.internationalCooperation}
                </h3>
                <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.7", color: "var(--muted)" }}>
                  {t.conferencesAndTwinningWithChapters}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      <UpcomingEvents />
      <FeaturedProjects />
      {everyone.length > 0 && (
        <section id="board" style={{ padding: "32px 24px" }}>
          <div style={{ maxWidth: "1160px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "24px" }}>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "16px", alignItems: "flex-end", justifyContent: "space-between" }}>
              <h2 className="lv2">
                {t.chapterBoard}
              </h2>
              <Link to={to("/board")} style={{ fontWeight: "700", minHeight: "44px", display: "inline-flex", alignItems: "center" }}>
                {t.fullBoard}
              </Link>
            </div>
            <div className="bdcar">
              <div className="homeboard" aria-live="polite">
                {members.map((m, i) => (
                  <Fragment key={i}>
                    <div style={{ position: "relative" }}>
                      <img src={m.photo} alt={m.name} style={{ display: "block", width: "100%", height: "360px", objectFit: "cover", objectPosition: "top", borderRadius: "28px" }} />
                      <div style={{ position: "absolute", left: "12px", right: "12px", bottom: "12px", background: "var(--surface)", borderRadius: "18px", padding: "12px 16px" }}>
                        <div style={{ fontWeight: "800", fontSize: "17px" }}>
                          {m.name}
                        </div>
                        <div style={{ fontSize: "14px", color: "var(--muted)", lineHeight: "1.6" }}>
                          {m.role}
                        </div>
                      </div>
                    </div>
                  </Fragment>
                ))}
              </div>
              <div className="bdswipe" tabIndex={0} role="group" aria-label={t.boardMembers}>
                {everyone.map((m, i) => (
                  <Fragment key={i}>
                    <div style={{ position: "relative" }}>
                      <img loading="lazy" src={m.photo} alt={m.name} style={{ display: "block", width: "100%", height: "360px", objectFit: "cover", objectPosition: "top", borderRadius: "28px" }} />
                      <div style={{ position: "absolute", left: "12px", right: "12px", bottom: "12px", background: "var(--surface)", borderRadius: "18px", padding: "12px 16px" }}>
                        <div style={{ fontWeight: "800", fontSize: "17px" }}>
                          {m.name}
                        </div>
                        <div style={{ fontSize: "14px", color: "var(--muted)", lineHeight: "1.6" }}>
                          {m.role}
                        </div>
                      </div>
                    </div>
                  </Fragment>
                ))}
              </div>
              <div className="bdnav">
                <button className="bdarrow bdprev" type="button" onClick={boardPrev} aria-label={t.previousBoardMembers}>
                  <svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M15 5l-7 7 7 7" />
                  </svg>
                </button>
                <span className="bdcount" aria-live="polite">
                  {boardCount}
                </span>
                <button className="bdarrow bdnext" type="button" onClick={boardNext} aria-label={t.nextBoardMembers}>
                  <svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </section>
      )}
      <LatestNews />
      <section style={{ padding: "24px" }}>
        <div style={{ maxWidth: "1160px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "24px" }}>
          <h2 className="lv4">
            {t.supportedBy}
          </h2>
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "32px 64px" }}>
            <SponsorGroup title={t.nationalPartner} list={tier("National Partner")} width={280} height={120} />
            <SponsorGroup title={t.mainSponsor} list={tier("Main Sponsor")} width={180} height={120} />
          </div>
          <SponsorGroup title={t.inKindSponsors} list={tier("In-Kind Sponsor")} width={220} height={100} />
          <SponsorGroup title={t.projectSponsors} list={tier("Project Sponsor")} width={180} height={100} />
        </div>
      </section>
      <section id="join" style={{ padding: "32px 24px" }}>
        <div style={{ maxWidth: "1160px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "24px" }}>
          <div className="joincard" style={{ padding: "clamp(32px,6vw,72px) 24px", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", gap: "20px" }}>
            <h2 className="lv5">
              {t.readyToMakeADifference}
            </h2>
            <p style={{ margin: "0", color: "var(--muted)", fontSize: "18px", lineHeight: "1.7" }}>
              {t.aged18To40Apply}
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", justifyContent: "center" }}>
              <Link className="joinbtn" to={to("/join")} style={{ background: "#FFC53D", color: "#07142B", border: "1.5px solid #FFC53D" }}>
                {t.applyForMembership}
              </Link>
              <Link className="joinbtn" to={to("/sponsor")} style={{ background: "var(--surface)", color: "var(--text)", border: "1.5px solid #1457E6" }}>
                {t.becomeASponsor}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
