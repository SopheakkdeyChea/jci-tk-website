/** Draws an event ticket as a PNG, entirely in the browser. Nothing is sent anywhere. */

const BLUE = '#1457E6';
const YELLOW = '#FFC53D';
const INK = '#07142B';
const MUTED = '#5A6B85';
const W = 1080;
const PAD = 84;

const graphemes = typeof Intl !== 'undefined' && Intl.Segmenter ? new Intl.Segmenter(undefined, { granularity: 'grapheme' }) : null;
const pieces = (word) => (graphemes ? [...graphemes.segment(word)].map((s) => s.segment) : [...word]);

/** Splits text into lines that fit `width`. Breaks at spaces, and inside a long word (Khmer has few spaces). */
function wrap(ctx, text, width) {
  const lines = [];
  let line = '';
  const push = () => { if (line) lines.push(line); line = ''; };
  for (const word of String(text || '').split(/\s+/).filter(Boolean)) {
    const tryLine = line ? `${line} ${word}` : word;
    if (ctx.measureText(tryLine).width <= width) { line = tryLine; continue; }
    push();
    if (ctx.measureText(word).width <= width) { line = word; continue; }
    for (const part of pieces(word)) {
      if (ctx.measureText(line + part).width > width) push();
      line += part;
    }
  }
  push();
  return lines;
}

function loadImage(src) {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.roundRect ? ctx.roundRect(x, y, w, h, r) : ctx.rect(x, y, w, h);
}

/**
 * fields: { title, when, venue, name, reference }, labels: { ticket, when, where, name, reference, show }.
 * Returns a PNG Blob.
 */
export async function drawTicket({ fields, labels, family }) {
  if (document.fonts?.ready) await document.fonts.ready;
  const logo = await loadImage('/images/logo.png');
  const font = (size, weight = 700) => `${weight} ${size}px ${family}`;
  const measure = document.createElement('canvas').getContext('2d');
  const inner = W - PAD * 2;

  measure.font = font(60, 800);
  const titleLines = wrap(measure, fields.title, inner).slice(0, 4);
  measure.font = font(38, 700);
  const whenLines = wrap(measure, fields.when, inner).slice(0, 2);
  const whereLines = fields.venue ? wrap(measure, fields.venue, inner).slice(0, 3) : [];
  const nameLines = wrap(measure, fields.name, inner).slice(0, 2);

  const top = 40;
  const logoBand = 150;
  const heroH = 70 + 36 + titleLines.length * 76 + 56;
  const block = (lines) => 34 + lines.length * 52 + 34;
  const bodyH = 20 + block(whenLines) + (whereLines.length ? block(whereLines) : 0) + block(nameLines);
  const cutY = top + logoBand + heroH + bodyH + 10;
  const stubH = fields.reference ? 250 : 170;
  const H = cutY + stubH + 40;

  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  ctx.textBaseline = 'alphabetic';

  ctx.fillStyle = '#E9EFFA';
  ctx.fillRect(0, 0, W, H);
  const cardX = 40;
  const cardW = W - 80;
  roundRect(ctx, cardX, top, cardW, H - top - 40, 36);
  ctx.fillStyle = '#FFFFFF';
  ctx.fill();
  ctx.save();
  roundRect(ctx, cardX, top, cardW, H - top - 40, 36);
  ctx.clip();

  if (logo) {
    const h = 86;
    const w = (logo.width / logo.height) * h;
    ctx.drawImage(logo, PAD, top + (logoBand - h) / 2, w, h);
  }

  const heroY = top + logoBand;
  ctx.fillStyle = BLUE;
  ctx.fillRect(cardX, heroY, cardW, heroH);
  ctx.fillStyle = YELLOW;
  ctx.font = font(28, 800);
  ctx.fillText(String(labels.ticket).toUpperCase(), PAD, heroY + 70);
  ctx.fillStyle = '#FFFFFF';
  ctx.font = font(60, 800);
  titleLines.forEach((line, i) => ctx.fillText(line, PAD, heroY + 70 + 36 + 60 + i * 76));

  let y = heroY + heroH + 20;
  const field = (label, lines) => {
    ctx.fillStyle = MUTED;
    ctx.font = font(26, 700);
    ctx.fillText(label, PAD, y + 34);
    ctx.fillStyle = INK;
    ctx.font = font(38, 700);
    lines.forEach((line, i) => ctx.fillText(line, PAD, y + 34 + 14 + 38 + i * 52 - 12));
    y += block(lines);
  };
  field(labels.when, whenLines);
  if (whereLines.length) field(labels.where, whereLines);
  field(labels.name, nameLines);

  ctx.restore();

  ctx.save();
  roundRect(ctx, cardX, top, cardW, H - top - 40, 36);
  ctx.clip();
  ctx.fillStyle = '#E9EFFA';
  [cardX, cardX + cardW].forEach((x) => { ctx.beginPath(); ctx.arc(x, cutY, 26, 0, Math.PI * 2); ctx.fill(); });
  ctx.restore();
  ctx.strokeStyle = '#C4D0E6';
  ctx.lineWidth = 4;
  ctx.setLineDash([16, 14]);
  ctx.beginPath();
  ctx.moveTo(cardX + 44, cutY);
  ctx.lineTo(cardX + cardW - 44, cutY);
  ctx.stroke();
  ctx.setLineDash([]);

  ctx.textAlign = 'center';
  const mid = W / 2;
  if (fields.reference) {
    ctx.fillStyle = MUTED;
    ctx.font = font(26, 700);
    ctx.fillText(labels.reference, mid, cutY + 66);
    ctx.fillStyle = INK;
    ctx.font = `800 70px ${family}`;
    ctx.fillText(fields.reference, mid, cutY + 150);
  }
  ctx.fillStyle = MUTED;
  ctx.font = font(28, 700);
  const showLines = wrap(ctx, labels.show, inner);
  showLines.slice(0, 2).forEach((line, i) => ctx.fillText(line, mid, cutY + (fields.reference ? 206 : 80) + i * 40));

  return new Promise((resolve) => canvas.toBlob(resolve, 'image/png'));
}
