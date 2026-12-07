import { Link } from 'react-router-dom';
import { useSite } from '../context/SiteContext';
import { useFormSubmit } from '../hooks/useFormSubmit';
import en from '../i18n/en/join.json';
import km from '../i18n/km/join.json';

export default function Join() {
  const { lang, to } = useSite();
  const t = lang === 'km' ? km : en;
  const { editing, sent, preview, error, sending, send, reset } = useFormSubmit('join');
  const notice = preview ? t.previewNotice : '';

  return (
    <>
      <main style={{ padding: "28px 24px 32px" }}>
        <div style={{ maxWidth: "1160px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "36px" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            <Link to={to("/")} style={{ alignSelf: "flex-start", display: "inline-flex", alignItems: "center", minHeight: "44px", fontWeight: "700" }}>
              {t.home}
            </Link>
            <h1 className="lv6">
              {t.becomeAMember}
            </h1>
            <p style={{ margin: "0", fontSize: "18px", lineHeight: "1.8", color: "var(--muted)" }}>
              {t.aged18To40Apply}
            </p>
          </div>
          <div className="formwrap">
            <div style={{ flex: "2 1 320px", minWidth: "0", display: "flex", flexDirection: "column", gap: "16px" }}>
              <h2 style={{ margin: "0", fontSize: "24px", lineHeight: "1.5", color: "var(--text)" }}>
                {t.whatYouGain}
              </h2>
              <div>
                <div style={{ padding: "16px 0", borderTop: "1px solid var(--line)" }}>
                  <h3 style={{ margin: "0", fontSize: "18px", lineHeight: "1.6", color: "var(--text)" }}>
                    {t.individualDevelopment}
                  </h3>
                  <p style={{ margin: "4px 0 0", lineHeight: "1.7", color: "var(--muted)" }}>
                    {t.trainingInSpeakingLeadershipAnd}
                  </p>
                </div>
                <div style={{ padding: "16px 0", borderTop: "1px solid var(--line)" }}>
                  <h3 style={{ margin: "0", fontSize: "18px", lineHeight: "1.6", color: "var(--text)" }}>
                    {t.communityImpact}
                  </h3>
                  <p style={{ margin: "4px 0 0", lineHeight: "1.7", color: "var(--muted)" }}>
                    {t.projectsThatAnswerRealNeeds}
                  </p>
                </div>
                <div style={{ padding: "16px 0", borderTop: "1px solid var(--line)" }}>
                  <h3 style={{ margin: "0", fontSize: "18px", lineHeight: "1.6", color: "var(--text)" }}>
                    {t.businessEntrepreneurship}
                  </h3>
                  <p style={{ margin: "4px 0 0", lineHeight: "1.7", color: "var(--muted)" }}>
                    {t.networkingAndLearningForFounders}
                  </p>
                </div>
                <div style={{ padding: "16px 0", borderTop: "1px solid var(--line)" }}>
                  <h3 style={{ margin: "0", fontSize: "18px", lineHeight: "1.6", color: "var(--text)" }}>
                    {t.internationalCooperation}
                  </h3>
                  <p style={{ margin: "4px 0 0", lineHeight: "1.7", color: "var(--muted)" }}>
                    {t.conferencesAndTwinningWithChapters}
                  </p>
                </div>
              </div>
              <h2 style={{ margin: "0", fontSize: "24px", lineHeight: "1.5", color: "var(--text)" }}>
                {t.howItWorks}
              </h2>
              <span style={{ alignSelf: "flex-start", padding: "2px 10px", borderRadius: "6px", background: "#FFC53D", color: "#07142B", fontSize: "12px", fontWeight: "800" }}>
                {t.draftText}
              </span>
              <ol style={{ margin: "0", paddingLeft: "22px", display: "flex", flexDirection: "column", gap: "10px", lineHeight: "1.7", color: "var(--muted)" }}>
                <li>
                  {t.sendTheApplicationForm}
                </li>
                <li>
                  {t.theChapterContactsYouTo}
                </li>
                <li>
                  {t.joinAnActivityAndMeet}
                </li>
                <li>
                  {t.theChapterConfirmsYourMembership}
                </li>
              </ol>
            </div>
            <div style={{ flex: "3 1 460px", minWidth: "0", background: "var(--surface)", border: "1px solid var(--line)", borderRadius: "24px", padding: "clamp(20px,3vw,32px)", boxShadow: "0 18px 50px rgba(7,20,43,.08)" }}>
              {editing && (
                <>
                  <form style={{ display: "flex", flexDirection: "column", gap: "18px" }} onSubmit={send}>
                    <h2 style={{ margin: "0", fontSize: "24px", lineHeight: "1.5", color: "var(--text)" }}>
                      {t.membershipApplication}
                    </h2>
                    <div style={{ fontSize: "13px", color: "var(--muted)" }}>
                      {t.fieldsMarkedAreRequired}
                    </div>
                    <div className="fgrid">
                      <label className="fld full">
                        {t.fullName}
                        <input type="text" name="full_name" required />
                      </label>
                      <label className="fld half">
                        {t.nameInKhmer}
                        <input type="text" name="name_in_khmer" />
                      </label>
                      <label className="fld half">
                        {t.dateOfBirth}
                        <input type="date" name="date_of_birth" required />
                      </label>
                      <label className="fld half">
                        {t.phoneNumber}
                        <input type="tel" name="phone_number" required />
                      </label>
                      <label className="fld half">
                        {t.email}
                        <input type="email" name="email" required />
                      </label>
                      <label className="fld full">
                        {t.occupationCompany}
                        <input type="text" name="occupation_company" />
                      </label>
                      <label className="fld full">
                        {t.areaThatInterestsYou}
                        <select name="area_that_interests">
                          <option value="Individual Development">
                            {t.individualDevelopment}
                          </option>
                          <option value="Community Impact">
                            {t.communityImpact}
                          </option>
                          <option value="Business & Entrepreneurship">
                            {t.businessEntrepreneurship}
                          </option>
                          <option value="International Cooperation">
                            {t.internationalCooperation}
                          </option>
                        </select>
                      </label>
                      <label className="fld full">
                        {t.whyDoYouWantTo}
                        <textarea rows={4} name="why_do_you" />
                      </label>
                    </div>
                    <label style={{ display: "flex", gap: "10px", alignItems: "flex-start", fontSize: "14px", lineHeight: "1.7", color: "var(--muted)" }}>
                      <input type="checkbox" style={{ width: "20px", height: "20px", flex: "none" }} name="consent" required />
                      {t.iAgreeThatJciToul}
                    </label>
                    <button type="submit" style={{ minHeight: "52px", border: "0", borderRadius: "12px", background: "#FFC53D", color: "#07142B", font: "inherit", fontWeight: "800", fontSize: "16px", cursor: "pointer" }}>
                      {t.sendApplication}
                    </button>
                  </form>
                </>
              )}
              {sent && (
                <>
                  <div role="status" style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "14px", textAlign: "center", padding: "48px 0" }}>
                    <div style={{ fontSize: "24px", lineHeight: "1.6", fontWeight: "800", color: "var(--text)" }}>
                      {t.thankYouForYourInterest}
                    </div>
                    <div style={{ color: "var(--muted)", lineHeight: "1.7" }}>
                      {notice}
                    </div>
                    <button type="button" onClick={reset} style={{ minHeight: "44px", padding: "0 20px", borderRadius: "12px", border: "1.5px solid #1457E6", background: "var(--surface)", color: "var(--text)", font: "inherit", fontWeight: "700", cursor: "pointer" }}>
                      {t.backToTheForm}
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
