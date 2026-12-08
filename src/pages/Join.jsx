import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useContent } from '../context/ContentContext';
import { useSite } from '../context/SiteContext';
import { useFormSubmit } from '../hooks/useFormSubmit';
import en from '../i18n/en/join.json';
import km from '../i18n/km/join.json';
import { toLocalDigits } from '../utils/digits';
import MemberStories from '../components/MemberStories';

// value: what is sent to the API. key: its wording in join.json. label/required: the box that asks for the school or company.
const TYPES = [
  { value: 'Student', key: 'typeStudent', label: 'schoolOrUniversity', required: true },
  { value: 'Company staff', key: 'typeCompanyStaff', label: 'company', required: true },
  { value: 'Government officer', key: 'typeGovernmentOfficer', label: 'ministryOrOffice' },
  { value: 'Business owner', key: 'typeBusinessOwner', label: 'businessName' },
  { value: 'Freelancer', key: 'typeFreelancer', label: 'occupationOrOrganisation' },
  { value: 'Other', key: 'typeOther', label: 'occupationOrOrganisation' },
];

const dollars = (value, lang) => toLocalDigits(`$${Number(value).toLocaleString('en-US', { maximumFractionDigits: 2 })}`, lang);

/** The yearly fee, from Settings in the admin. Changes when the applicant says they are a student. */
function FeeBox({ membership, student, t, lang }) {
  const discounted = Number(membership.student_fee) < Number(membership.fee);
  const box = { display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8, padding: '12px 16px', borderRadius: 12, background: 'var(--surface)', border: '1px solid var(--line)' };
  const pill = { marginLeft: 8, padding: '2px 10px', borderRadius: 999, background: '#DFF5E6', color: '#14633A', fontSize: 12, fontWeight: 800, whiteSpace: 'nowrap' };
  return (
    <div style={box} role="status">
      <span style={{ color: 'var(--text)', fontWeight: 700 }}>
        {t.yearlyFee}
        {student && discounted && <span style={pill}>{t.studentDiscount.replace('{n}', toLocalDigits(membership.student_discount_percent, lang))}</span>}
      </span>
      <span style={{ fontSize: 20, fontWeight: 800, color: 'var(--text)' }}>
        {student && discounted && <span style={{ textDecoration: 'line-through', color: 'var(--muted)', fontSize: 15, fontWeight: 600, marginRight: 8 }}>{dollars(membership.fee, lang)}</span>}
        {dollars(student ? membership.student_fee : membership.fee, lang)}
      </span>
    </div>
  );
}

export default function Join() {
  const { lang, to } = useSite();
  const t = lang === 'km' ? km : en;
  const { editing, sent, preview, error, sending, send, reset } = useFormSubmit('join');
  const notice = preview ? t.previewNotice : '';
  const { membership } = useContent();
  const [kind, setKind] = useState('');
  const type = TYPES.find((x) => x.value === kind);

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
                      <label className={type ? 'fld half' : 'fld full'}>
                        {t.youAre}
                        <select name="you_are" required value={kind} onChange={(e) => setKind(e.target.value)}>
                          <option value="" disabled>{t.choose}</option>
                          {TYPES.map((x) => <option key={x.value} value={x.value}>{t[x.key]}</option>)}
                        </select>
                      </label>
                      {type && (
                        <label className="fld half">
                          {t[type.label]}
                          <input type="text" name="school_or_company" required={type.required} maxLength={160} />
                        </label>
                      )}
                      {membership && (
                        <div className="full">
                          <FeeBox membership={membership} student={kind === 'Student'} t={t} lang={lang} />
                          {!kind && Number(membership.student_fee) < Number(membership.fee) && (
                            <div style={{ fontSize: 13, color: 'var(--muted)', marginTop: 6 }}>{t.studentsPay.replace('{fee}', dollars(membership.student_fee, lang))}</div>
                          )}
                        </div>
                      )}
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
          <MemberStories title={t.whatOurMembersSay} />
        </div>
      </main>
    </>
  );
}
