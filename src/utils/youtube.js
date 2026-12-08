/** The video id in a YouTube address (watch, youtu.be, shorts, embed or live), or '' when it is not one. */
export function youtubeId(url) {
  try {
    const u = new URL(url);
    const host = u.hostname.replace(/^(www|m|music)\./, '');
    let id = '';
    if (host === 'youtu.be') id = u.pathname.slice(1).split('/')[0];
    else if (host === 'youtube.com' || host === 'youtube-nocookie.com') {
      const [first, second] = u.pathname.split('/').filter(Boolean);
      id = first === 'watch' ? u.searchParams.get('v') || '' : ['embed', 'shorts', 'live'].includes(first) ? second || '' : '';
    }
    return /^[\w-]{6,20}$/.test(id) ? id : '';
  } catch {
    return '';
  }
}
