const KHMER = '០១២៣៤៥៦៧៨៩';

/** Shows numbers with Khmer digits on the Khmer pages. */
export const toLocalDigits = (value, lang) =>
  lang === 'km' ? String(value).replace(/\d/g, (d) => KHMER[d]) : String(value);
