/** The logo, or the sponsor's name when no logo has been uploaded. */
export default function SponsorLogo({ sponsor }) {
  return sponsor.logo ? (
    <img loading="lazy" decoding="async" src={sponsor.logo} alt={sponsor.name} style={{ display: 'block', maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }} />
  ) : (
    <span style={{ color: '#07142B', fontWeight: 700, fontSize: 13, textAlign: 'center' }}>{sponsor.name}</span>
  );
}
