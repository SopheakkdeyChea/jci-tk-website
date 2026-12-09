import { Link, useSearchParams } from 'react-router-dom';
import { useState } from 'react';
import { useSite } from '../context/SiteContext';
import { useContent } from '../context/ContentContext';
import { buildContent } from '../api/content';
import { srcSet } from '../utils/images';
import { mapLink } from '../utils/calendar';
import Ticket from '../components/Ticket';
import { useFormSubmit } from '../hooks/useFormSubmit';
import en from '../i18n/en/register.json';
import km from '../i18n/km/register.json';

const TEXT = {
  en: { none: 'No events are open for registration right now.', full: 'This event is full.', about: 'About this event', map: 'Map', price: 'Ticket price', perPerson: 'per person', guestPrice: 'Guest', payNote: 'Ticket price', duplicate: 'You are already registered for this event with this email.' },
  km: { none: 'បច្ចុប្បន្នមិនទាន់មានព្រឹត្តិការណ៍ទទួលចុះឈ្មោះទេ។', full: 'ព្រឹត្តិការណ៍នេះពេញហើយ។', about: 'អំពីព្រឹត្តិការណ៍នេះ', map: 'ផែនទី', price: 'តម្លៃសំបុត្រ', perPerson: 'ក្នុងម្នាក់', guestPrice: 'ភ្ញៀវ', payNote: 'តម្លៃសំបុត្រ', duplicate: 'អ៊ីមែលនេះបានចុះឈ្មោះសម្រាប់ព្រឹត្តិការណ៍នេះរួចហើយ។' },
};

export default function Register() {
  const { lang, to } = useSite();
  const t = lang === 'km' ? km : en;
  const events = useContent().registerEvents;
  const [params] = useSearchParams();
  const [you, setYou] = useState('JCI member');
  const [pick, setPick] = useState(() => Math.max(0, events.findIndex((ev) => String(ev.id) === params.get('event'))));
  const cur = events[pick];
  const choose = (e) => setPick(Number(e.target.value));
  const { editing, sent, preview, error, problem, sending, send, reset, reference, submitted } = useFormSubmit('register');
  const notice = preview ? t.previewNotice : '';
  const extra = TEXT[lang];

  return (
    <>
      <main style={{ padding: "28px 24px 32px" }}>
        <div style={{ maxWidth: "1160px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "28px" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            <Link to={to("/events")} style={{ alignSelf: "flex-start", display: "inline-flex", alignItems: "center", minHeight: "44px", fontWeight: "700" }}>
              {t.allEvents}
            </Link>
            <h1 className="lv6">
              {t.eventRegistration}
            </h1>
            <p style={{ margin: "0", fontSize: "18px", lineHeight: "1.8", color: "var(--muted)" }}>
              {t.chooseAnEventAndTell}
            </p>
          </div>
          {!cur && <p style={{ margin: 0, color: "var(--muted)", lineHeight: 1.8 }}>{extra.none}</p>}
          {cur && <div className="formwrap">
            <aside style={{ flex: "2 1 300px", minWidth: "0", background: "var(--surface)", border: "1px solid var(--line)", borderRadius: "24px", padding: "clamp(20px,3vw,32px)", display: "flex", flexDirection: "column", gap: "14px" }}>
              <div style={{ color: "var(--muted)", fontWeight: "700", lineHeight: "1.6" }}>
                {t.youAreRegisteringFor}
              </div>
              <div style={{ alignSelf: "flex-start", minWidth: "76px", padding: "10px 14px", borderRadius: "16px", background: "#FFC53D", color: "#07142B", textAlign: "center" }}>
                <div style={{ fontSize: "30px", fontWeight: "800", lineHeight: "1.2" }}>
                  {cur.d}
                </div>
                <div style={{ fontWeight: "800", lineHeight: "1.4" }}>
                  {cur.m}
                </div>
              </div>
              <h2 style={{ margin: "0", fontSize: "24px", lineHeight: "1.5", color: "var(--text)" }}>
                {cur.title}
              </h2>
              <div style={{ lineHeight: "1.7", color: "var(--muted)" }}>
                {cur.meta}
              </div>
              {cur.price && (
                <div style={{ alignSelf: "flex-start", display: "inline-flex", alignItems: "baseline", gap: "8px", padding: "8px 16px", borderRadius: "12px", background: "var(--tint)", color: "var(--tint-text)" }}>
                  <span style={{ fontWeight: "700" }}>{extra.price}</span>
                  <span style={{ fontSize: "22px", fontWeight: "800", lineHeight: "1.4" }}>{cur.byType?.[you] || cur.price}</span>
                  {cur.paidBy?.[you] && <span style={{ fontSize: "14px", fontWeight: "700" }}>{extra.perPerson}</span>}
                </div>
              )}
              {cur.discountNote && <div style={{ fontSize: "14px", lineHeight: "1.7", color: "var(--muted)" }}>{cur.paid ? `${extra.guestPrice} ${cur.price} · ${cur.discountNote}` : cur.discountNote}</div>}
              {mapLink(cur.mapUrl, cur.venue) && (
                <a href={mapLink(cur.mapUrl, cur.venue)} target="_blank" rel="noopener noreferrer" style={{ alignSelf: "flex-start", display: "inline-flex", alignItems: "center", gap: "8px", minHeight: "44px", padding: "0 18px", borderRadius: "12px", border: "1.5px solid var(--line)", color: "var(--text)", fontWeight: "700", fontSize: "15px" }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z" /><circle cx="12" cy="10" r="2.5" /></svg>
                  {extra.map}
                </a>
              )}
              {cur.image && <img src={cur.image} srcSet={srcSet(cur.image)} sizes="(min-width: 780px) 400px, 100vw" alt="" decoding="async" style={{ display: "block", width: "100%", height: "auto", borderRadius: "14px", background: "var(--ph)" }} />}
              {cur.about && (
                <div>
                  <div style={{ fontWeight: "800", lineHeight: "1.6", color: "var(--text)", marginBottom: "4px" }}>{extra.about}</div>
                  <p style={{ margin: "0", lineHeight: "1.9", color: "var(--muted)", whiteSpace: "pre-line" }}>{cur.about}</p>
                </div>
              )}
              <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                <span style={{ padding: "3px 12px", borderRadius: "8px", background: "var(--tint)", color: "var(--tint-text)", fontSize: "13px", fontWeight: "700" }}>
                  {cur.label}
                </span>
                {cur.sample && (
                  <span style={{ padding: "3px 12px", borderRadius: "8px", border: "1px dashed var(--line)", color: "var(--muted)", fontSize: "13px", fontWeight: "700" }}>
                    {t.sample}
                  </span>
                )}
              </div>
            </aside>
            <div style={{ flex: "3 1 460px", minWidth: "0", background: "var(--surface)", border: "1px solid var(--line)", borderRadius: "24px", padding: "clamp(20px,3vw,32px)", boxShadow: "0 18px 50px rgba(7,20,43,.08)" }}>
              {editing && (
                <>
                  <form style={{ display: "flex", flexDirection: "column", gap: "18px" }} onSubmit={send}>
                    <h2 style={{ margin: "0", fontSize: "24px", lineHeight: "1.5", color: "var(--text)" }}>
                      {t.yourDetails}
                    </h2>
                    <div style={{ fontSize: "13px", color: "var(--muted)" }}>
                      {t.fieldsMarkedAreRequired}
                    </div>
                    <div className="fgrid">
                      <label className="fld full">
                        {t.event}
                        <select value={pick} onChange={choose} name="event" required>
                          {events.map((ev, i) => (<option key={i} value={i}>{ev.title} · {ev.d} {ev.m}</option>))}
                        </select>
                      </label>
                      <label className="fld full">
                        {t.fullName}
                        <input type="text" name="full_name" required />
                      </label>
                      <label className="fld half">
                        {t.phoneNumber}
                        <input type="tel" name="phone_number" required />
                      </label>
                      <label className="fld half">
                        {t.email}
                        <input type="email" name="email" required />
                      </label>
                      <label className="fld half">
                        {t.companyOrSchool}
                        <input type="text" name="company_or_school" />
                      </label>
                      <label className="fld half">
                        {t.youAre}
                        <select name="you_are" required value={you} onChange={(e) => setYou(e.target.value)}>
                          <option value="JCI member">
                            {t.jciMember}
                          </option>
                          <option value="Student">
                            {t.student}
                          </option>
                          <option value="Guest">
                            {t.guest}
                          </option>
                        </select>
                      </label>
                      <label className="fld full">
                        {t.notesOrSpecialRequests}
                        <textarea rows={3} name="notes_or_special" />
                      </label>
                    </div>
                    <label style={{ display: "flex", gap: "10px", alignItems: "flex-start", fontSize: "14px", lineHeight: "1.7", color: "var(--muted)" }}>
                      <input type="checkbox" style={{ width: "20px", height: "20px", flex: "none" }} name="consent" required />
                      {t.iAgreeThatJciToul}
                    </label>
                    {cur.paid && <p style={{ margin: 0, fontWeight: 700, color: "var(--text)" }}>{extra.payNote}: {cur.byType?.[you] || cur.price}{cur.paidBy?.[you] ? ` ${extra.perPerson}` : ""}</p>}
                    {error && <p role="alert" style={{ margin: 0, fontWeight: 700, color: "#B42318" }}>{problem?.email?.some?.((m) => /already/i.test(m)) ? extra.duplicate : problem?.detail || t.sendError}</p>}
                    {cur.full && <p role="status" style={{ margin: 0, fontWeight: 700 }}>{extra.full}</p>}
                    <button type="submit" disabled={cur.full} style={{ minHeight: "52px", border: "0", borderRadius: "12px", background: "#FFC53D", color: "#07142B", font: "inherit", fontWeight: "800", fontSize: "16px", cursor: cur.full ? "not-allowed" : "pointer", opacity: cur.full ? 0.5 : 1 }}>
                      {t.confirmRegistration}
                    </button>
                    {cur.id ? (
                      <input type="hidden" name="event_id" value={cur.id} />
                    ) : (
                      <input type="hidden" name="event_title" value={buildContent(null, "en").registerEvents[pick].title} />
                    )}
                  </form>
                </>
              )}
              {sent && (
                <>
                  <div role="status" style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "14px", textAlign: "center", padding: "32px 0" }}>
                    <div style={{ fontSize: "24px", lineHeight: "1.6", fontWeight: "800", color: "var(--text)" }}>
                      {t.registeredTitle}
                    </div>
                    <div style={{ color: "var(--muted)", lineHeight: "1.7" }}>
                      {preview ? notice : t.ticketHelp}
                    </div>
                    <Ticket t={t} event={cur} name={submitted?.full_name || ""} reference={reference} />
                    <button type="button" onClick={reset} style={{ minHeight: "44px", padding: "0 20px", borderRadius: "12px", border: "1.5px solid #1457E6", background: "var(--surface)", color: "var(--text)", font: "inherit", fontWeight: "700", cursor: "pointer" }}>
                      {t.backToTheForm}
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>}
        </div>
      </main>
    </>
  );
}
