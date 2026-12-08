import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useSite } from '../context/SiteContext';
import { useContent } from '../context/ContentContext';
import SponsorLogo from '../components/SponsorLogo';
import { useFormSubmit } from '../hooks/useFormSubmit';
import en from '../i18n/en/sponsor.json';
import km from '../i18n/km/sponsor.json';

const LOGO_TYPES = ['image/png', 'image/jpeg', 'image/webp'];
const LOGO_MAX_MB = 5;

/** A file box for the logo, with a small preview. Checks type and size before anything is sent. */
function LogoField({ t }) {
  const [picture, setPicture] = useState(null); // { url, name }
  const [problem, setProblem] = useState('');
  useEffect(() => () => picture && URL.revokeObjectURL(picture.url), [picture]);

  function choose(event) {
    const input = event.target;
    const file = input.files[0];
    setProblem('');
    if (!file) return setPicture(null);
    const wrong = !LOGO_TYPES.includes(file.type) ? t.logoWrongType : file.size > LOGO_MAX_MB * 1024 * 1024 ? t.logoTooBig : '';
    if (wrong) {
      input.value = '';
      setPicture(null);
      return setProblem(wrong);
    }
    setPicture({ url: URL.createObjectURL(file), name: file.name });
  }

  return (
    <label className="fld full" style={{ position: 'relative' }}>
      {t.companyLogo}
      <span style={{ display: 'flex', alignItems: 'center', gap: 16, flexWrap: 'wrap', padding: 14, border: '1.5px dashed var(--line)', borderRadius: 12, background: 'var(--surface)', cursor: 'pointer' }}>
        {picture ? (
          <img src={picture.url} alt="" style={{ width: 96, height: 64, objectFit: 'contain', background: '#fff', borderRadius: 8, border: '1px solid var(--line)' }} />
        ) : (
          <span aria-hidden="true" style={{ width: 96, height: 64, display: 'grid', placeItems: 'center', borderRadius: 8, background: 'var(--bg, #F3F6FB)', color: 'var(--muted)', fontSize: 28 }}>+</span>
        )}
        <span style={{ display: 'flex', flexDirection: 'column', gap: 2, minWidth: 0 }}>
          <span style={{ fontWeight: 800, color: 'var(--text)' }}>{picture ? t.changePicture : t.chooseAPicture}</span>
          <span style={{ fontSize: 13, color: 'var(--muted)', overflowWrap: 'anywhere' }}>{picture ? picture.name : t.logoHelp}</span>
        </span>
      </span>
      <input type="file" name="logo" accept={LOGO_TYPES.join(',')} required onChange={choose}
        style={{ position: 'absolute', left: 0, bottom: 0, width: 1, height: 1, opacity: 0 }} />
      {problem && <span role="alert" style={{ color: '#B42318', fontSize: 14, fontWeight: 700 }}>{problem}</span>}
    </label>
  );
}

export default function Sponsor() {
  const { lang, to } = useSite();
  const t = lang === 'km' ? km : en;
  const { sponsors } = useContent();
  const { editing, sent, preview, error, sending, send, reset } = useFormSubmit('sponsor');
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
              {t.becomeASponsor}
            </h1>
            <p style={{ margin: "0", fontSize: "18px", lineHeight: "1.8", color: "var(--muted)" }}>
              {t.supportYoungLeadersAndCommunity}
            </p>
          </div>
          <div className="formwrap">
            <div style={{ flex: "2 1 320px", minWidth: "0", display: "flex", flexDirection: "column", gap: "16px" }}>
              <h2 style={{ margin: "0", fontSize: "24px", lineHeight: "1.5", color: "var(--text)" }}>
                {t.waysToSupport}
              </h2>
              <span style={{ alignSelf: "flex-start", padding: "2px 10px", borderRadius: "6px", background: "#FFC53D", color: "#07142B", fontSize: "12px", fontWeight: "800" }}>
                {t.draftText}
              </span>
              <div>
                <div style={{ padding: "16px 0", borderTop: "1px solid var(--line)" }}>
                  <h3 style={{ margin: "0", fontSize: "18px", lineHeight: "1.6", color: "var(--text)" }}>
                    {t.mainSponsor}
                  </h3>
                  <p style={{ margin: "4px 0 0", lineHeight: "1.7", color: "var(--muted)" }}>
                    {t.leadSupportForTheChapter}
                  </p>
                </div>
                <div style={{ padding: "16px 0", borderTop: "1px solid var(--line)" }}>
                  <h3 style={{ margin: "0", fontSize: "18px", lineHeight: "1.6", color: "var(--text)" }}>
                    {t.inKindSponsor}
                  </h3>
                  <p style={{ margin: "4px 0 0", lineHeight: "1.7", color: "var(--muted)" }}>
                    {t.provideGoodsOrServicesSuch}
                  </p>
                </div>
                <div style={{ padding: "16px 0", borderTop: "1px solid var(--line)" }}>
                  <h3 style={{ margin: "0", fontSize: "18px", lineHeight: "1.6", color: "var(--text)" }}>
                    {t.projectSponsor}
                  </h3>
                  <p style={{ margin: "4px 0 0", lineHeight: "1.7", color: "var(--muted)" }}>
                    {t.backOneProjectOrEvent}
                  </p>
                </div>
              </div>
              <h2 style={{ margin: "0", fontSize: "24px", lineHeight: "1.5", color: "var(--text)" }}>
                {t.ourCurrentSponsors}
              </h2>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
                {sponsors.filter((s) => s.tier !== "National Partner").map((sponsor) => (
                  <div key={sponsor.name} style={{ width: "130px", height: "76px", boxSizing: "border-box", padding: "8px", background: "#fff", border: "1px solid var(--line)", borderRadius: "12px", display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <SponsorLogo sponsor={sponsor} />
                  </div>
                ))}
              </div>
            </div>
            <div style={{ flex: "3 1 460px", minWidth: "0", background: "var(--surface)", border: "1px solid var(--line)", borderRadius: "24px", padding: "clamp(20px,3vw,32px)", boxShadow: "0 18px 50px rgba(7,20,43,.08)" }}>
              {editing && (
                <>
                  <form style={{ display: "flex", flexDirection: "column", gap: "18px" }} onSubmit={send}>
                    <h2 style={{ margin: "0", fontSize: "24px", lineHeight: "1.5", color: "var(--text)" }}>
                      {t.sponsorshipEnquiry}
                    </h2>
                    <div style={{ fontSize: "13px", color: "var(--muted)" }}>
                      {t.fieldsMarkedAreRequired}
                    </div>
                    <div className="fgrid">
                      <label className="fld full">
                        {t.companyOrOrganisation}
                        <input type="text" name="company_or_organisation" required />
                      </label>
                      <label className="fld half">
                        {t.contactPerson}
                        <input type="text" name="contact_person" required />
                      </label>
                      <label className="fld half">
                        {t.position}
                        <input type="text" name="position" />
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
                        {t.typeOfSupport}
                        <select name="type_of_support">
                          <option value="Main Sponsor">
                            {t.mainSponsor}
                          </option>
                          <option value="In-Kind Sponsor">
                            {t.inKindSponsor}
                          </option>
                          <option value="Project Sponsor">
                            {t.projectSponsor}
                          </option>
                          <option value="Not sure yet">
                            {t.notSureYet}
                          </option>
                        </select>
                      </label>
                      <LogoField t={t} />
                      <label className="fld full">
                        {t.message}
                        <textarea rows={4} name="message" />
                      </label>
                    </div>
                    <label style={{ display: "flex", gap: "10px", alignItems: "flex-start", fontSize: "14px", lineHeight: "1.7", color: "var(--muted)" }}>
                      <input type="checkbox" style={{ width: "20px", height: "20px", flex: "none" }} name="consent" required />
                      {t.iAgreeThatJciToul}
                    </label>
                    <button type="submit" style={{ minHeight: "52px", border: "0", borderRadius: "12px", background: "#FFC53D", color: "#07142B", font: "inherit", fontWeight: "800", fontSize: "16px", cursor: "pointer" }}>
                      {t.sendEnquiry}
                    </button>
                  </form>
                </>
              )}
              {sent && (
                <>
                  <div role="status" style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "14px", textAlign: "center", padding: "48px 0" }}>
                    <div style={{ fontSize: "24px", lineHeight: "1.6", fontWeight: "800", color: "var(--text)" }}>
                      {t.thankYouForOfferingYour}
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
