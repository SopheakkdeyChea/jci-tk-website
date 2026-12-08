// The three "latest" blocks on the home page. They show the first three records of each data file.
import { Link } from 'react-router-dom';
import { useSite } from '../context/SiteContext';
import { useContent } from '../context/ContentContext';

const TEXT = {
  en: { events: 'Upcoming events', allEvents: 'All events →', register: 'Register', sample: 'Sample', noEvents: 'No upcoming events announced yet.', projects: 'Our projects', allProjects: 'All projects →', sampleProject: 'Sample project: ', news: 'Latest news', allNews: 'All news →' },
  km: { events: 'ព្រឹត្តិការណ៍នាពេលខាងមុខ', allEvents: 'ព្រឹត្តិការណ៍ទាំងអស់ →', register: 'ចុះឈ្មោះ', sample: 'គំរូ', noEvents: 'មិនទាន់មានការប្រកាសព្រឹត្តិការណ៍ខាងមុខនៅឡើយទេ។', projects: 'គម្រោងរបស់យើង', allProjects: 'គម្រោងទាំងអស់ →', sampleProject: 'គម្រោងគំរូ៖ ', news: 'ព័ត៌មានថ្មីៗ', allNews: 'ព័ត៌មានទាំងអស់ →' },
};

const grid = { display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(min(320px,100%),1fr))', gap: 20 };

function Block({ id, title, link, linkText, listStyle, children }) {
  return (
    <section id={id} style={{ padding: '32px 24px' }}>
      <div style={{ maxWidth: 1160, margin: '0 auto', display: 'flex', flexDirection: 'column', gap: 24 }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, alignItems: 'flex-end', justifyContent: 'space-between' }}>
          <h2 className="section-title">{title}</h2>
          <Link to={link} style={{ fontWeight: 700, minHeight: 44, display: 'inline-flex', alignItems: 'center' }}>{linkText}</Link>
        </div>
        <div className="cards" style={listStyle}>{children}</div>
      </div>
    </section>
  );
}

export function UpcomingEvents() {
  const { lang, to } = useSite();
  const t = TEXT[lang];
  const events = useContent().events.upcoming.slice(0, 3);

  return (
    <Block id="events" title={t.events} link={to('/events')} linkText={t.allEvents} listStyle={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
      {events.length === 0 && <p style={{ color: 'var(--muted)' }}>{t.noEvents}</p>}
      {events.map((e) => (
        <div key={e.id ?? e.title} style={{ display: 'flex', flexWrap: 'wrap', gap: 20, alignItems: 'center', background: 'var(--surface)', borderRadius: 24, padding: '16px 20px' }}>
          <div style={{ width: 92, height: 80, borderRadius: 18, background: 'var(--tint)', color: 'var(--tint-text)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', fontWeight: 800, lineHeight: 1.5 }}>
            <span style={{ fontSize: 22 }}>{e.d}</span>
            <span style={{ fontSize: 13 }}>{e.m}</span>
          </div>
          <div style={{ flex: '1 1 260px' }}>
            <h3 style={{ margin: '0 0 4px', fontSize: 19, lineHeight: 1.5 }}>{e.title}</h3>
            <div style={{ fontSize: 15, lineHeight: 1.7, color: 'var(--muted)' }}>
              {[e.sample && t.sample, e.label, e.meta.split(' · ')[0]].filter(Boolean).join(' · ')}
            </div>
          </div>
          <Link to={to('/register')} style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', minHeight: 50, padding: '0 26px', borderRadius: 12, background: '#FFC53D', color: '#07142B', fontWeight: 800, fontSize: 16 }}>
            {t.register}
          </Link>
        </div>
      ))}
    </Block>
  );
}

export function FeaturedProjects() {
  const { lang, to } = useSite();
  const t = TEXT[lang];

  return (
    <Block id="projects" title={t.projects} link={to('/projects')} linkText={t.allProjects} listStyle={grid}>
      {useContent().projects.slice(0, 3).map((p, i) => (
        <Link key={p.id ?? p.title} to={`${to('/projects')}?open=${i}`} className="cardlink" aria-label={p.title}>
        <article style={{ background: 'var(--surface)', borderRadius: 28, padding: '12px 12px 24px', display: 'flex', flexDirection: 'column', gap: 14 }}>
          <img loading="lazy" decoding="async" src={p.img} alt="" style={{ display: 'block', width: '100%', height: 240, objectFit: 'cover', borderRadius: 20 }} />
          <div style={{ padding: '0 12px', display: 'flex', flexDirection: 'column', gap: 8 }}>
            <span style={{ alignSelf: 'flex-start', display: 'inline-block', padding: '6px 14px', borderRadius: 99, background: 'var(--tint)', color: 'var(--tint-text)', fontSize: 14, fontWeight: 700 }}>{p.label}</span>
            <h3 style={{ margin: '4px 0 0', fontSize: 22, lineHeight: 1.5 }}>{p.title}</h3>
            <p style={{ margin: 0, fontSize: 15, lineHeight: 1.7, color: 'var(--muted)' }}>
              {p.sample ? t.sampleProject : ''}{lang === 'en' && p.sample ? p.short.charAt(0).toLowerCase() + p.short.slice(1) : p.short}
            </p>
          </div>
        </article>
        </Link>
      ))}
    </Block>
  );
}

export function LatestNews() {
  const { lang, to } = useSite();
  const t = TEXT[lang];

  return (
    <Block id="news" title={t.news} link={to('/news')} linkText={t.allNews} listStyle={grid}>
      {useContent().news.slice(0, 3).map((n, i) => (
        <Link key={n.id ?? n.title} to={`${to('/news')}?open=${i}`} className="cardlink" aria-label={n.title}>
        <article style={{ background: 'var(--surface)', border: '1px solid var(--line)', borderRadius: 28, padding: '12px 12px 24px', display: 'flex', flexDirection: 'column', gap: 6 }}>
          <img loading="lazy" decoding="async" src={n.img} alt="" style={{ display: 'block', width: '100%', height: 210, objectFit: 'cover', borderRadius: 20 }} />
          <div style={{ padding: '8px 12px 0', fontSize: 14, lineHeight: 1.6, color: 'var(--muted)' }}>{n.date}</div>
          <h3 style={{ margin: 0, padding: '0 12px', fontSize: 18, lineHeight: 1.6, color: 'var(--text)' }}>{n.title}</h3>
        </article>
        </Link>
      ))}
    </Block>
  );
}
