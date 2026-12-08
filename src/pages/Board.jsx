import { Fragment } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { useState } from 'react';
import { useScrollTopOnOpen } from '../hooks/useScrollTopOnOpen';
import { useSite } from '../context/SiteContext';
import { useContent } from '../context/ContentContext';
import { BOARD_GROUPS } from '../api/content';
import { toLocalDigits } from '../utils/digits';
import BoardCards from '../components/BoardCards';
import en from '../i18n/en/board.json';
import km from '../i18n/km/board.json';

export default function Board() {
  const { lang, to } = useSite();
  const t = lang === 'km' ? km : en;
  const { board } = useContent();
  const [params, setParams] = useSearchParams();
  const wanted = board.people.find((p) => String(p.id) === params.get('person') && (!params.get('year') || String(p.year) === params.get('year')));
  const [year, setYear] = useState(wanted ? wanted.year : board.latestYear);
  const [openId, setOpen] = useState(wanted ? wanted.id : -1);
  useScrollTopOnOpen(openId);
  const [group, setGroup] = useState('all');
  const [yearsOpen, setYearsOpen] = useState(false);

  const colours = (on) => ({ bg: on ? '#FFC53D' : 'var(--surface)', fg: on ? '#07142B' : 'var(--text)' });
  const years = board.years.map((y) => ({
    label: toLocalDigits(y, lang), on: y === year, ...colours(y === year),
    pick: () => { setYear(y); setOpen(-1); setGroup('all'); setYearsOpen(false); },
  }));
  // newest 5 years as tabs, the rest inside "More"
  const recentYears = years.slice(0, 5);
  const olderYears = years.slice(5);
  const picked = olderYears.find((y) => y.on);
  const hasOlder = olderYears.length > 0;
  const moreLabel = picked ? picked.label : t.more;
  const { bg: moreBg, fg: moreFg } = colours(Boolean(picked));
  const toggleYears = () => setYearsOpen((open) => !open);

  // people of the chosen year, already in display order
  const people = board.people.filter((p) => p.year === year);
  const sections = [
    ['off', t.executiveOfficers, t.executiveOfficers],
    ['vp', t.vicePresidents, t.vicePresidents],
    ['adv', t.advisors, t.advisorsAndCommittee],
    ['dir', t.directors, t.directors],
  ].map(([key, chip, heading], i) => ({ key, chip, heading, list: people.filter((p) => p.group === BOARD_GROUPS[i]) }))
    .filter((section) => section.list.length > 0);
  const chips = [{ key: 'all', chip: t.all, list: people }, ...sections];

  const yearLabel = toLocalDigits(year, lang);
  const isLatest = year === board.latestYear;
  const isFlat = year === 2023 && !board.messages[year]; // published as one list, without teams
  const isEmpty = people.length === 0;
  const emptyText = t.boardNotAdded.replace('{y}', yearLabel);

  const message = board.messages[year];
  const president = people.find((p) => p.id === message?.personId) || people[0];
  const showPresident = !isFlat && president && (message || isLatest);

  const isDetail = people.some((p) => p.id === openId);
  const isList = !isDetail;
  const cur = people.find((p) => p.id === openId);
  const close = () => { setOpen(-1); if (params.has('person')) setParams({}, { replace: true }); };
  const step = (d) => () => {
    const at = people.findIndex((p) => p.id === openId);
    setOpen(people[(at + d + people.length) % people.length].id);
  };
  const prev = step(-1);
  const next = step(1);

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
                <h1 className="lv7">
                  {t.boardOfDirectors}{" "}{yearLabel}
                </h1>
                {isLatest && !isEmpty && (
                  <>
                    <p style={{ margin: "0", maxWidth: "620px", fontSize: "17px", lineHeight: "1.8", color: "var(--muted)" }}>
                      {t.theTeamLeadingJciToul}
                    </p>
                  </>
                )}
                <div role="group" aria-label={t.boardYear} style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginTop: "14px" }}>
                  {recentYears.map((yr, i) => (
                    <Fragment key={i}>
                      <button type="button" onClick={yr.pick} aria-pressed={yr.on} style={{ minHeight: "44px", padding: "0 20px", borderRadius: "8px", border: "1px solid var(--line)", background: yr.bg, color: yr.fg, font: "inherit", fontWeight: "800", cursor: "pointer" }}>
                        {yr.label}
                      </button>
                    </Fragment>
                  ))}
                  {hasOlder && (
                    <>
                      <div style={{ position: "relative" }}>
                        <button type="button" onClick={toggleYears} aria-expanded={yearsOpen} aria-label={`Older years (${moreLabel})`} style={{ display: "inline-flex", alignItems: "center", gap: "8px", minHeight: "44px", padding: "0 18px", borderRadius: "8px", border: "1px solid var(--line)", background: moreBg, color: moreFg, font: "inherit", fontWeight: "800", cursor: "pointer" }}>
                          {moreLabel}
                          <svg width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            <path d="M5 9l7 7 7-7" />
                          </svg>
                        </button>
                        {yearsOpen && (
                          <>
                            <div style={{ position: "absolute", top: "calc(100% + 8px)", right: "0", minWidth: "100%", zIndex: "15", display: "flex", flexDirection: "column", gap: "8px", maxHeight: "260px", overflowY: "auto", padding: "12px", background: "var(--surface)", border: "1px solid var(--line)", borderRadius: "14px", boxShadow: "0 12px 30px rgba(7,20,43,.16)" }}>
                              {olderYears.map((yr, i) => (
                                <Fragment key={i}>
                                  <button type="button" onClick={yr.pick} aria-pressed={yr.on} style={{ minHeight: "44px", padding: "0 20px", borderRadius: "8px", border: "1px solid var(--line)", background: yr.bg, color: yr.fg, font: "inherit", fontWeight: "800", cursor: "pointer" }}>
                                    {yr.label}
                                  </button>
                                </Fragment>
                              ))}
                            </div>
                          </>
                        )}
                      </div>
                    </>
                  )}
                </div>
              </div>
              {!isEmpty && !isFlat && (
                <div style={{ display: "flex", flexDirection: "column", gap: "32px" }}>
                  {showPresident && (
                    <div className="lead" style={{ background: "var(--surface)", border: "1px solid var(--line)", borderRadius: "20px", padding: "20px" }}>
                      <img src={president.photo} alt={president.name} width="300" height="400" loading="lazy" decoding="async" style={{ display: "block", width: "min(300px,100%)", aspectRatio: "3/4", objectFit: "cover", borderRadius: "14px" }} />
                      <div style={{ flex: "1 1 240px", display: "flex", flexDirection: "column", gap: "14px" }}>
                        <div style={{ alignSelf: "flex-start", padding: "6px 14px", borderRadius: "8px", background: "#FFC53D", color: "#07142B", fontWeight: "800", fontSize: "14px" }}>
                          {t.presidentSMessage}
                        </div>
                        <div style={{ fontSize: "clamp(22px,2.6vw,30px)", lineHeight: "1.5", fontWeight: "800", color: "var(--text)" }}>
                          {message?.head || t.aShortMessageFromThe}
                        </div>
                        <p style={{ margin: "0", fontSize: "16px", lineHeight: "1.8", color: "var(--muted)", whiteSpace: "pre-line" }}>
                          {message?.body || t.n23SentencesAboutThis}
                        </p>
                        <div style={{ fontSize: "17px", lineHeight: "1.7", color: "var(--text)" }}>
                          <strong>
                            {president.name}
                          </strong>
                          <span style={{ color: "var(--muted)" }}>
                            {" "}{lang === "km" ? `ប្រធានសាខា ឆ្នាំ${yearLabel}` : `${yearLabel} Local President`}
                          </span>
                        </div>
                        <button type="button" onClick={() => setOpen(president.id)} style={{ alignSelf: "flex-start", minHeight: "44px", padding: "0 20px", borderRadius: "8px", border: "0", background: "#0B5FD0", color: "#fff", font: "inherit", fontWeight: "700", cursor: "pointer" }}>
                          {t.viewDetails}
                        </button>
                      </div>
                    </div>
                  )}
                  <div role="group" aria-label={t.boardGroup} style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
                    {chips.map((c) => (
                      <button key={c.key} type="button" onClick={() => setGroup(c.key)} aria-pressed={group === c.key} style={{ minHeight: "44px", padding: "0 18px", borderRadius: "999px", border: "1px solid var(--line)", background: colours(group === c.key).bg, color: colours(group === c.key).fg, font: "inherit", fontWeight: "800", fontSize: "15px", lineHeight: "1.5", cursor: "pointer" }}>
                        {c.chip}{" "}
                        <span style={{ opacity: ".65" }}>
                          {toLocalDigits(c.list.length, lang)}
                        </span>
                      </button>
                    ))}
                  </div>
                  {sections.filter((section) => group === "all" || group === section.key).map((section) => (
                    <section key={section.key} style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
                      <h2 style={{ margin: "0", fontSize: "24px", lineHeight: "1.5", color: "var(--text)" }}>
                        {section.heading}
                      </h2>
                      <div className="bdgrid">
                        <BoardCards people={section.list} onOpen={setOpen} label={t.viewDetailsFor} />
                      </div>
                    </section>
                  ))}
                </div>
              )}
              {!isEmpty && isFlat && (
                <section style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
                  <p style={{ margin: "0", color: "var(--muted)", lineHeight: "1.8" }}>
                    {t.namesAndRolesAsListed}
                  </p>
                  <div className="bdgrid">
                    <BoardCards people={people} onOpen={setOpen} label={t.viewDetailsFor} />
                  </div>
                </section>
              )}
              {isEmpty && (
                <>
                  <section style={{ background: "var(--surface)", border: "1px dashed var(--line)", borderRadius: "20px", padding: "48px 24px", textAlign: "center", display: "flex", flexDirection: "column", gap: "8px" }}>
                    <h2 style={{ margin: "0", fontSize: "22px", lineHeight: "1.6", color: "var(--text)" }}>
                      {emptyText}
                    </h2>
                    <p style={{ margin: "0", color: "var(--muted)", lineHeight: "1.8" }}>
                      {t.sendTheNamesRolesAnd}
                    </p>
                  </section>
                </>
              )}
              <p style={{ margin: "0", color: "var(--muted)", fontSize: "14px" }}>
                {t.jciToulKorkWasFounded}
              </p>
            </div>
          </>
        )}
        {isDetail && (
          <>
            <div style={{ maxWidth: "960px", margin: "0 auto", display: "flex", flexDirection: "column", gap: "24px" }}>
              <button type="button" onClick={close} style={{ alignSelf: "flex-start", minHeight: "44px", padding: "0 18px", borderRadius: "8px", border: "1px solid var(--line)", background: "var(--surface)", color: "var(--text)", font: "inherit", fontWeight: "700", cursor: "pointer" }}>
                {t.allBoardMembers}
              </button>
              <article style={{ display: "flex", flexWrap: "wrap", gap: "32px", alignItems: "flex-start", background: "var(--surface)", border: "1px solid var(--line)", borderRadius: "20px", padding: "24px" }}>
                <img src={cur.photo} alt={cur.name} width="300" height="400" loading="lazy" decoding="async" style={{ display: "block", margin: "0 auto", width: "min(300px,100%)", aspectRatio: "3/4", objectFit: "cover", objectPosition: "top", borderRadius: "14px" }} />
                <div style={{ flex: "1 1 320px", minWidth: "0", display: "flex", flexDirection: "column", gap: "16px" }}>
                  <h1 style={{ margin: "0", fontSize: "clamp(28px,4vw,40px)", lineHeight: "1.4", fontWeight: "800", color: "var(--text)" }}>
                    {cur.name}
                  </h1>
                  <dl style={{ margin: "0" }}>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "4px 16px", padding: "12px 0", borderBottom: "1px solid var(--line)", lineHeight: "1.7" }}>
                      <dt style={{ flex: "0 0 190px", color: "var(--muted)" }}>
                        {t.position}
                      </dt>
                      <dd style={{ margin: "0", fontWeight: "700", color: "var(--text)" }}>
                        {cur.role}
                      </dd>
                    </div>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "4px 16px", padding: "12px 0", borderBottom: "1px solid var(--line)", lineHeight: "1.7" }}>
                      <dt style={{ flex: "0 0 190px", color: "var(--muted)" }}>
                        {t.term}
                      </dt>
                      <dd style={{ margin: "0", fontWeight: "700", color: "var(--text)" }}>
                        {cur.term}
                      </dd>
                    </div>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "4px 16px", padding: "12px 0", borderBottom: "1px solid var(--line)", lineHeight: "1.7" }}>
                      <dt style={{ flex: "0 0 190px", color: "var(--muted)" }}>
                        {t.team}
                      </dt>
                      <dd style={{ margin: "0", fontWeight: "700", color: "var(--text)" }}>
                        {cur.grp}
                      </dd>
                    </div>
                    {cur.occupation && (
                      <div style={{ display: "flex", flexWrap: "wrap", gap: "4px 16px", padding: "12px 0", borderBottom: "1px solid var(--line)", lineHeight: "1.7" }}>
                        <dt style={{ flex: "0 0 190px", color: "var(--muted)" }}>
                          {t.occupationCompany}
                        </dt>
                        <dd style={{ margin: "0", fontWeight: "700", color: "var(--text)" }}>
                          {cur.occupation}
                        </dd>
                      </div>
                    )}
                    {cur.memberSince && (
                      <div style={{ display: "flex", flexWrap: "wrap", gap: "4px 16px", padding: "12px 0", borderBottom: "1px solid var(--line)", lineHeight: "1.7" }}>
                        <dt style={{ flex: "0 0 190px", color: "var(--muted)" }}>
                          {t.jciMemberSince}
                        </dt>
                        <dd style={{ margin: "0", fontWeight: "700", color: "var(--text)" }}>
                          {cur.memberSince}
                        </dd>
                      </div>
                    )}
                    {cur.contact && (
                      <div style={{ display: "flex", flexWrap: "wrap", gap: "4px 16px", padding: "12px 0", borderBottom: "1px solid var(--line)", lineHeight: "1.7" }}>
                        <dt style={{ flex: "0 0 190px", color: "var(--muted)" }}>
                          {t.contact}
                        </dt>
                        <dd style={{ margin: "0", fontWeight: "700", color: "var(--text)" }}>
                          {cur.contact}
                        </dd>
                      </div>
                    )}
                  </dl>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", alignItems: "center" }}>
                    <h2 style={{ margin: "0", fontSize: "20px", lineHeight: "1.5", color: "var(--text)" }}>
                      {t.aboutThisRole}
                    </h2>
                    {!cur.duty && (
                      <span style={{ padding: "2px 10px", borderRadius: "6px", background: "#FFC53D", color: "#07142B", fontSize: "12px", fontWeight: "800" }}>
                        {t.draftText}
                      </span>
                    )}
                  </div>
                  <p style={{ margin: "0", lineHeight: "1.8", color: "var(--muted)" }}>
                    {cur.duty || t.toBeAdded}
                  </p>
                  {cur.bio && (
                    <>
                      <h2 style={{ margin: "0", fontSize: "20px", lineHeight: "1.5", color: "var(--text)" }}>
                        {t.biography}
                      </h2>
                      {cur.bio.split(/\r?\n\s*\r?\n/).filter((x) => x.trim()).map((para, i) => (
                        <p key={i} style={{ margin: "0", lineHeight: "1.8", color: "var(--muted)" }}>
                          {para}
                        </p>
                      ))}
                    </>
                  )}
                </div>
              </article>
              <div style={{ display: "flex", justifyContent: "space-between", gap: "12px" }}>
                <button type="button" onClick={prev} style={{ minHeight: "44px", padding: "0 18px", borderRadius: "8px", border: "1px solid var(--line)", background: "var(--surface)", color: "var(--text)", font: "inherit", fontWeight: "700", cursor: "pointer" }}>
                  {t.previous}
                </button>
                <button type="button" onClick={next} style={{ minHeight: "44px", padding: "0 18px", borderRadius: "8px", border: "1px solid var(--line)", background: "var(--surface)", color: "var(--text)", font: "inherit", fontWeight: "700", cursor: "pointer" }}>
                  {t.next}
                </button>
              </div>
            </div>
          </>
        )}
      </main>
    </>
  );
}
