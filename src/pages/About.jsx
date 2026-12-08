import YouTubeVideo from '../components/YouTubeVideo';
import { Link } from 'react-router-dom';
import { useSite } from '../context/SiteContext';
import { toLocalDigits } from '../utils/digits';
import { useContent } from '../context/ContentContext';
import en from '../i18n/en/about.json';
import km from '../i18n/km/about.json';

export default function About() {
  const { lang, to } = useSite();
  const t = lang === 'km' ? km : en;
  const { about, stats } = useContent();
  const saved = about || { items: [], milestones: [] };
  const offers = [
    [t.individualDevelopment, t.trainingInSpeakingLeadershipAnd],
    [t.communityImpact, t.projectsThatAnswerRealNeeds],
    [t.businessEntrepreneurship, t.networkingAndLearningForFounders],
    [t.internationalCooperation, t.conferencesAndTwinningWithChapters],
  ].map(([title, text], i) => [saved.items[i]?.title || title, saved.items[i]?.text || text]);
  const journey = saved.milestones.length
    ? saved.milestones.map((m) => [m.label, m.text])
    : [[t.n2020, t.jciToulKorkIsFounded], [t.n2023, t.sunSihanithnovyServesAsLocal], [t.n2026, t.ruosSathServesAsLocal], [t.september2026, t.theChapterHoldsTheVision]];
  const numbers = [
    [stats ? toLocalDigits(stats.members, lang) : t.n80, t.members],
    [stats ? toLocalDigits(stats.projects, lang) : t.n20, t.projects],
    [stats ? toLocalDigits(stats.events, lang) : t.n50, t.eventsThisYear],
    [stats ? toLocalDigits(stats.partners, lang) : t.n10, t.partners],
  ];

  return (
    <>
      <main style={{ padding: "28px 24px 32px" }}>
        <div style={{ maxWidth: "1160px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "40px" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
            <Link to={to("/")} style={{ alignSelf: "flex-start", display: "inline-flex", alignItems: "center", minHeight: "44px", fontWeight: "700" }}>
              {t.home}
            </Link>
            <h1 className="lv6">
              {t.aboutUs}
            </h1>
            <p style={{ margin: "0", maxWidth: "720px", fontSize: "19px", lineHeight: "1.8", color: "var(--muted)" }}>
              {saved.intro || t.jciToulKorkIsA}
            </p>
            <img src={saved.photo || "/images/about-team.jpg"} alt={t.jciToulKorkMembers} loading="lazy" decoding="async" style={{ display: "block", width: "100%", height: "auto", marginTop: "14px", borderRadius: "20px" }} />
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(340px,100%),1fr))", gap: "20px" }}>
            <div style={{ background: "var(--surface)", border: "1px solid var(--line)", borderRadius: "20px", padding: "28px", display: "flex", flexDirection: "column", gap: "12px", borderTop: "4px solid #0B5FD0" }}>
              <h2 style={{ margin: "0", fontSize: "24px", lineHeight: "1.5", color: "var(--text)" }}>
                {t.ourVision}
              </h2>
              <p style={{ margin: "0", fontSize: "17px", lineHeight: "1.8", color: "var(--muted)" }}>
                {saved.vision || t.lastingSupportForYoungLeaders}
              </p>
            </div>
            <div style={{ background: "var(--surface)", border: "1px solid var(--line)", borderRadius: "20px", padding: "28px", display: "flex", flexDirection: "column", gap: "12px", borderTop: "4px solid #FFC53D" }}>
              <h2 style={{ margin: "0", fontSize: "24px", lineHeight: "1.5", color: "var(--text)" }}>
                {t.ourMission}
              </h2>
              <p style={{ margin: "0", fontSize: "17px", lineHeight: "1.8", color: "var(--muted)" }}>
                {saved.mission || t.toInspireYoungPeopleTo}
              </p>
            </div>
          </div>
          <section style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
            <h2 className="lv2">
              {t.whatWeDo}
            </h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(240px,100%),1fr))", gap: "20px" }}>
              {offers.map(([title, text]) => (
                <div key={title} style={{ background: "var(--surface)", border: "1px solid var(--line)", borderRadius: "20px", padding: "28px", display: "flex", flexDirection: "column", gap: "8px" }}>
                  <h3 style={{ margin: "0", fontSize: "19px", lineHeight: "1.6", color: "var(--text)" }}>
                    {title}
                  </h3>
                  <p style={{ margin: "0", lineHeight: "1.7", color: "var(--muted)" }}>
                    {text}
                  </p>
                </div>
              ))}
            </div>
          </section>
          <section style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
            <h2 className="lv2">
              {t.theChapterInNumbers}
            </h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(200px,100%),1fr))", gap: "20px" }}>
              {numbers.map(([value, label]) => (
                <div key={label} style={{ background: "var(--surface)", border: "1px solid var(--line)", borderRadius: "20px", padding: "28px", textAlign: "center" }}>
                  <div style={{ fontSize: "44px", lineHeight: "1.3", fontWeight: "800", color: "#0B5FD0" }}>
                    {value}
                  </div>
                  <div style={{ lineHeight: "1.6", color: "var(--muted)" }}>
                    {label}
                  </div>
                </div>
              ))}
            </div>
          </section>
          <section style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
            <h2 className="lv2">
              {t.ourJourney}
            </h2>
            <ol style={{ listStyle: "none", margin: "0", padding: "0" }}>
              {journey.map(([when, what]) => (
                <li key={when + what} style={{ display: "flex", flexWrap: "wrap", gap: "6px 24px", padding: "20px 0", borderTop: "1px solid var(--line)", lineHeight: "1.7" }}>
                  <div style={{ flex: "0 0 170px", fontWeight: "800", fontSize: "18px", color: "var(--text)" }}>
                    {when}
                  </div>
                  <div style={{ flex: "1 1 300px", color: "var(--muted)" }}>
                    {what}
                  </div>
                </li>
              ))}
            </ol>
          </section>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "14px", justifyContent: "center" }}>
            <Link to={to("/board")} style={{ display: "inline-flex", alignItems: "center", minHeight: "48px", padding: "0 22px", borderRadius: "8px", fontWeight: "800", border: "1.5px solid var(--line)", color: "var(--text)" }}>
              {t.meetTheBoard}
            </Link>
            <Link to={to("/join")} style={{ display: "inline-flex", alignItems: "center", minHeight: "48px", padding: "0 22px", borderRadius: "8px", fontWeight: "800", background: "#FFC53D", color: "#07142B" }}>
              {t.becomeAMember}
            </Link>
          </div>
          {saved.video && (
            <div style={{ width: "100%", maxWidth: "640px", margin: "0 auto" }}>
              <YouTubeVideo url={saved.video} title={t.aboutUs} />
            </div>
          )}
        </div>
      </main>
    </>
  );
}
