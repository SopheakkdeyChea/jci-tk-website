import { Link } from 'react-router-dom';
import { useSite } from '../context/SiteContext';
import en from '../i18n/en/about.json';
import km from '../i18n/km/about.json';

export default function About() {
  const { lang, to } = useSite();
  const t = lang === 'km' ? km : en;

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
              {t.jciToulKorkIsA}
            </p>
            <img src="/images/about-team.jpg" alt={t.jciToulKorkMembers} style={{ display: "block", width: "100%", height: "auto", marginTop: "14px", borderRadius: "20px" }} />
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(340px,100%),1fr))", gap: "20px" }}>
            <div style={{ background: "var(--surface)", border: "1px solid var(--line)", borderRadius: "20px", padding: "28px", display: "flex", flexDirection: "column", gap: "12px", borderTop: "4px solid #0B5FD0" }}>
              <h2 style={{ margin: "0", fontSize: "24px", lineHeight: "1.5", color: "var(--text)" }}>
                {t.ourVision}
              </h2>
              <p style={{ margin: "0", fontSize: "17px", lineHeight: "1.8", color: "var(--muted)" }}>
                {t.lastingSupportForYoungLeaders}
              </p>
            </div>
            <div style={{ background: "var(--surface)", border: "1px solid var(--line)", borderRadius: "20px", padding: "28px", display: "flex", flexDirection: "column", gap: "12px", borderTop: "4px solid #FFC53D" }}>
              <h2 style={{ margin: "0", fontSize: "24px", lineHeight: "1.5", color: "var(--text)" }}>
                {t.ourMission}
              </h2>
              <p style={{ margin: "0", fontSize: "17px", lineHeight: "1.8", color: "var(--muted)" }}>
                {t.toInspireYoungPeopleTo}
              </p>
            </div>
          </div>
          <section style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
            <h2 className="lv2">
              {t.whatWeDo}
            </h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(240px,100%),1fr))", gap: "20px" }}>
              <div style={{ background: "var(--surface)", border: "1px solid var(--line)", borderRadius: "20px", padding: "28px", display: "flex", flexDirection: "column", gap: "8px" }}>
                <h3 style={{ margin: "0", fontSize: "19px", lineHeight: "1.6", color: "var(--text)" }}>
                  {t.individualDevelopment}
                </h3>
                <p style={{ margin: "0", lineHeight: "1.7", color: "var(--muted)" }}>
                  {t.trainingInSpeakingLeadershipAnd}
                </p>
              </div>
              <div style={{ background: "var(--surface)", border: "1px solid var(--line)", borderRadius: "20px", padding: "28px", display: "flex", flexDirection: "column", gap: "8px" }}>
                <h3 style={{ margin: "0", fontSize: "19px", lineHeight: "1.6", color: "var(--text)" }}>
                  {t.communityImpact}
                </h3>
                <p style={{ margin: "0", lineHeight: "1.7", color: "var(--muted)" }}>
                  {t.projectsThatAnswerRealNeeds}
                </p>
              </div>
              <div style={{ background: "var(--surface)", border: "1px solid var(--line)", borderRadius: "20px", padding: "28px", display: "flex", flexDirection: "column", gap: "8px" }}>
                <h3 style={{ margin: "0", fontSize: "19px", lineHeight: "1.6", color: "var(--text)" }}>
                  {t.businessEntrepreneurship}
                </h3>
                <p style={{ margin: "0", lineHeight: "1.7", color: "var(--muted)" }}>
                  {t.networkingAndLearningForFounders}
                </p>
              </div>
              <div style={{ background: "var(--surface)", border: "1px solid var(--line)", borderRadius: "20px", padding: "28px", display: "flex", flexDirection: "column", gap: "8px" }}>
                <h3 style={{ margin: "0", fontSize: "19px", lineHeight: "1.6", color: "var(--text)" }}>
                  {t.internationalCooperation}
                </h3>
                <p style={{ margin: "0", lineHeight: "1.7", color: "var(--muted)" }}>
                  {t.conferencesAndTwinningWithChapters}
                </p>
              </div>
            </div>
          </section>
          <section style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
            <h2 className="lv2">
              {t.theChapterInNumbers}
            </h2>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(200px,100%),1fr))", gap: "20px" }}>
              <div style={{ background: "var(--surface)", border: "1px solid var(--line)", borderRadius: "20px", padding: "28px", textAlign: "center" }}>
                <div style={{ fontSize: "44px", lineHeight: "1.3", fontWeight: "800", color: "#0B5FD0" }}>
                  {t.n80}
                </div>
                <div style={{ lineHeight: "1.6", color: "var(--muted)" }}>
                  {t.members}
                </div>
              </div>
              <div style={{ background: "var(--surface)", border: "1px solid var(--line)", borderRadius: "20px", padding: "28px", textAlign: "center" }}>
                <div style={{ fontSize: "44px", lineHeight: "1.3", fontWeight: "800", color: "#0B5FD0" }}>
                  {t.n20}
                </div>
                <div style={{ lineHeight: "1.6", color: "var(--muted)" }}>
                  {t.projects}
                </div>
              </div>
              <div style={{ background: "var(--surface)", border: "1px solid var(--line)", borderRadius: "20px", padding: "28px", textAlign: "center" }}>
                <div style={{ fontSize: "44px", lineHeight: "1.3", fontWeight: "800", color: "#0B5FD0" }}>
                  {t.n50}
                </div>
                <div style={{ lineHeight: "1.6", color: "var(--muted)" }}>
                  {t.eventsThisYear}
                </div>
              </div>
              <div style={{ background: "var(--surface)", border: "1px solid var(--line)", borderRadius: "20px", padding: "28px", textAlign: "center" }}>
                <div style={{ fontSize: "44px", lineHeight: "1.3", fontWeight: "800", color: "#0B5FD0" }}>
                  {t.n10}
                </div>
                <div style={{ lineHeight: "1.6", color: "var(--muted)" }}>
                  {t.partners}
                </div>
              </div>
            </div>
          </section>
          <section style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
            <h2 className="lv2">
              {t.ourJourney}
            </h2>
            <ol style={{ listStyle: "none", margin: "0", padding: "0" }}>
              <li style={{ display: "flex", flexWrap: "wrap", gap: "6px 24px", padding: "20px 0", borderTop: "1px solid var(--line)", lineHeight: "1.7" }}>
                <div style={{ flex: "0 0 170px", fontWeight: "800", fontSize: "18px", color: "var(--text)" }}>
                  {t.n2020}
                </div>
                <div style={{ flex: "1 1 300px", color: "var(--muted)" }}>
                  {t.jciToulKorkIsFounded}
                </div>
              </li>
              <li style={{ display: "flex", flexWrap: "wrap", gap: "6px 24px", padding: "20px 0", borderTop: "1px solid var(--line)", lineHeight: "1.7" }}>
                <div style={{ flex: "0 0 170px", fontWeight: "800", fontSize: "18px", color: "var(--text)" }}>
                  {t.n2023}
                </div>
                <div style={{ flex: "1 1 300px", color: "var(--muted)" }}>
                  {t.sunSihanithnovyServesAsLocal}
                </div>
              </li>
              <li style={{ display: "flex", flexWrap: "wrap", gap: "6px 24px", padding: "20px 0", borderTop: "1px solid var(--line)", lineHeight: "1.7" }}>
                <div style={{ flex: "0 0 170px", fontWeight: "800", fontSize: "18px", color: "var(--text)" }}>
                  {t.n2026}
                </div>
                <div style={{ flex: "1 1 300px", color: "var(--muted)" }}>
                  {t.ruosSathServesAsLocal}
                </div>
              </li>
              <li style={{ display: "flex", flexWrap: "wrap", gap: "6px 24px", padding: "20px 0", borderTop: "1px solid var(--line)", lineHeight: "1.7" }}>
                <div style={{ flex: "0 0 170px", fontWeight: "800", fontSize: "18px", color: "var(--text)" }}>
                  {t.september2026}
                </div>
                <div style={{ flex: "1 1 300px", color: "var(--muted)" }}>
                  {t.theChapterHoldsTheVision}
                </div>
              </li>
            </ol>
          </section>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "14px", justifyContent: "center" }}>
            <Link to={to("/board")} style={{ display: "inline-flex", alignItems: "center", minHeight: "48px", padding: "0 22px", borderRadius: "8px", fontWeight: "800", border: "1.5px solid var(--line)", color: "var(--text)" }}>
              {t.meetTheBoard}
            </Link>
            <Link to={to("/")} style={{ display: "inline-flex", alignItems: "center", minHeight: "48px", padding: "0 22px", borderRadius: "8px", fontWeight: "800", background: "#FFC53D", color: "#07142B" }}>
              {t.becomeAMember}
            </Link>
          </div>
        </div>
      </main>
    </>
  );
}
