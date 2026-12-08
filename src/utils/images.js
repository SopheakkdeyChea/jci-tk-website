/** Cloudinary pictures from the API are at most 900 px wide (w_900). A phone card needs about half that, so offer both. */
export function srcSet(url) {
  if (!url || !/\/upload\/[^/]*w_900,/.test(url)) return undefined;
  return `${url.replace('w_900,', 'w_480,')} 480w, ${url} 900w`;
}
