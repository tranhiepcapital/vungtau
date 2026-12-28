// Sign lettering and what stands inside the shops, drawn on canvas. The names are real (public/data/p); lettering and colours are plain guesses, never a logo.
import * as THREE from 'three';
import { freeAfterUpload } from './textures.js';

// Two flat colours a sign: board, letters. One texture layer holds only the letters, as a mask.
export const SIGN_COLORS = [['#f3c21b', '#b3161b'], ['#c4161c', '#fff3c4'], ['#f7f7f4', '#c4161c'], ['#0d4f8b', '#ffffff'], ['#0f6b3c', '#ffe94a'], ['#17191c', '#f4c64e'], ['#f6efe0', '#17518a'], ['#e8781a', '#ffffff'], ['#1fa3b8', '#ffffff'], ['#f5d53a', '#0f5a35'], ['#5b2a1c', '#f7e3bd'], ['#d63f78', '#ffffff'],
  ['#c8141e', '#ffffff'], ['#0b7a43', '#ffffff'], ['#f7f7f4', '#0f6b3c'], ['#f7f7f4', '#0d4f8b'], ['#1b2f6b', '#ffffff'], ['#f4e9ee', '#a8326a'], ['#2b2b2e', '#ffffff'], ['#efe6d2', '#5b2a1c'], ['#a3231d', '#ffd45e'], ['#2f7fc4', '#ffffff'], ['#1c4f9c', '#ffffff'], ['#6b1f2e', '#f3d9a0']];
export const PLATE = 22, STREET = 21;
const BY_TRADE = [[0, 1, 2, 7, 9, 19], [10, 19, 5, 18, 13, 6], [3, 12, 13, 0, 9], [3, 8, 1, 0, 15], [18, 11, 2, 17, 5], [13, 14, 15, 8], [3, 1, 0, 16, 15], [3, 16, 5, 1, 15, 23, 13], [17, 11, 5, 23, 18], [13, 16, 12, 15], [11, 14, 0, 17], [5, 18, 23, 1], [22, 12, 15], [22, 12, 20], [20, 10, 1]];
const CHAINS = [[/winmart|vinmart|kfc|highlands|agribank|lotte|jollibee|techcombank|fpt/, 12], [/circle k|sacombank|pnj/, 16], [/vietcombank|long chau|bach hoa xanh|phuc long|pharmacity|katinat|petrolimex/, 13], [/dien may xanh|vietinbank|bidv|acb|co\.?op|gs25|mb ?bank/, 3], [/the gioi di dong|mobile world/, 0]];
export const hashOf = t => { let h = 7; for (let i = 0; i < t.length; i++) h = Math.imul(h ^ t.charCodeAt(i), 0x01000193) ^ h >>> 13; return h >>> 0; };
const plain = t => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[đĐ]/g, 'd').toLowerCase();
export function colorsOf(text, trade) { const p = plain(text); return CHAINS.find(([r]) => r.test(p))?.[1] ?? BY_TRADE[trade][hashOf(p) % BY_TRADE[trade].length]; }

// Only faces that hold every Vietnamese letter, so no letter falls back to another face.
const FONTS = ['800 {}px Arial, "Helvetica Neue", Roboto, sans-serif', '700 {}px "Times New Roman", "Noto Serif", serif', '700 {}px Tahoma, Verdana, Roboto, sans-serif', 'italic 700 {}px Arial, Roboto, sans-serif'];
// Longest complete trade first, including on boards without a name.
const KIND = /^(đại lý xổ số kiến thiết|đại lý vé số|đại lý xổ số|vé số|tiệm gạo|cửa hàng gạo|đại lý gạo|cửa hàng điện tử|cửa hàng xe máy|cửa hàng gas|cửa hàng hải sản|cửa hàng máy lọc nước|cửa hàng đtdđ|tiệm vàng|tiệm bạc|tiệm bánh mì|tiệm bánh|lò bánh mì|bakery|photocopy|văn phòng phẩm|nhà sách|tiệm đồ câu|ngư lưới cụ|hiệu buôn|cửa hàng vật liệu xây dựng|cửa hàng điện nước|cửa hàng đồ sắt|cửa hàng điện thoại|phụ kiện điện thoại|sửa xe|nhà may|tiệm may|shop thời trang|shop quần áo|thời trang|salon tóc nam|viện tóc|tiệm tóc|hớt tóc nam|hớt tóc|uốn tóc nữ|uốn tóc|tóc nam|khách sạn|nhà nghỉ trọ|nhà nghỉ|nhà hàng hải sản|nhà hàng|nhà thuốc tư nhân|nhà thuốc tây|nhà thuốc|nha khoa|phòng khám|cà phê muối|cà phê|café|cafe|coffee|quán cà phê|quán cafe|quán cơm|quán ăn gia đình|quán ăn|quán hủ tiếu|quán bánh khọt|quán nhậu|quán hải sản|bánh khọt|cơm tấm|quán|tiệm|cửa hàng tạp hóa|cửa hàng tự chọn|cửa hàng|siêu thị|tạp hóa|tạp hoá|vựa hải sản khô|vựa hải sản|hải sản|trường|chùa|ngân hàng|công ty tnhh|công ty|shop|spa|salon|hair salon|thẩm mỹ viện|trung tâm|điện máy|hẻm)(?:\s+|$)/iu;
function namedLines(text) {
  text = text.normalize('NFC');
  const k = text.match(KIND);
  if (!k) return null;
  const name = text.slice(k[0].length);
  if (!name) return [[text, 1]];
  if (name.length > 24) {
    // Balance only the tail, keeping the entire trade on the top line.
    const tail = balanced(name);
    return [[k[1], .26], ...tail.map(([t]) => [t, .74 / tail.length])];
  }
  return [[k[1], .36], [name, .64]];
}
export function linesOf(text) {                            // one line, a small word above the name, or two equal lines
  return namedLines(text) ?? balanced(text);
}
function balanced(text) {
  if (text.length < 19) return [[text, 1]];
  const w = text.split(' '); let best = [1e9]; for (let i = 1; i < w.length; i++) { const a = w.slice(0, i).join(' '), b = w.slice(i).join(' '), d = Math.max(a.length, b.length); if (d < best[0]) best = [d, a, b]; }
  return best.length > 1 ? [[best[1], .5], [best[2], .5]] : [[text, 1]];
}

// Boards from nearly square to a long band: the lettering is laid out for the shape it will hang in, on one, two or three lines, whichever reads largest.
export const SHAPES = [1.6, 2, 2.5, 3, 4, 5.5, 8], shapeOf = a => SHAPES.reduce((b, s) => Math.abs(Math.log(s / a)) < Math.abs(Math.log(b / a)) ? s : b);
function layouts(text) {
  const named = namedLines(text); if (named) return [named];
  const w = text.split(' '), out = [[[text, 1]]], cut = (w, n) => { if (n < 2) return [[w.join(' ')]]; const o = []; for (let i = 1; i <= w.length - n + 1; i++) for (const q of cut(w.slice(i), n - 1)) o.push([w.slice(0, i).join(' '), ...q]); return o; };
  const best = (w, n) => cut(w, n).sort((a, b) => Math.max(...a.map(t => t.length)) - Math.max(...b.map(t => t.length)))[0];
  if (w.length > 1 && w.length < 13) { out.push(best(w, 2).map(t => [t, .5])); if (w.length > 2) out.push(best(w, 3).map(t => [t, 1 / 3])); }
  return out;
}

// A fixed number of lettering layers, lent to what is near the eye and handed back when its cell or tile goes: the cost does not grow with the city.
let shared = null; export const signPool = small => shared ??= makePool(small);      // one for all tiles
function makePool(small) {
  const W = small ? 256 : 512, H = W / 4, N = small ? 384 : 512, tex = new THREE.DataArrayTexture(null, W, H, N);
  Object.assign(tex, { format: THREE.RedFormat, minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter, generateMipmaps: true, anisotropy: 8, unpackAlignment: 1, needsUpdate: true }); tex.source.dataReady = false;     // room on the card only, no copy in memory
  const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d', { willReadFrequently: true }), to = new THREE.Vector3();
  const mips = []; for (let w = W, h = H; ; w = Math.max(1, w >> 1), h = Math.max(1, h >> 1)) { mips.push({ w, h, t: new THREE.DataTexture(new Uint8Array(w * h), w, h, THREE.RedFormat) }); if (w === 1 && h === 1) break; }
  const lent = new Map(), free = Array.from({ length: N - 2 }, (_, i) => N - 1 - i); let renderer = null, missed = 0;
  const fit = (t, font, x, y, w, h, bold = false) => {                   // the whole line inside the box, accents and tails included
    g.font = font.replace('{}', 100); const m = g.measureText(t), up = m.actualBoundingBoxAscent, down = m.actualBoundingBoxDescent, s = Math.min(w / m.width, h / Math.max(up + down, 74), 1.15);
    if (bold) {
      // Condense horizontally without shaving off stacked accents or descenders.
      const width = 2 * Math.max(m.actualBoundingBoxLeft, m.actualBoundingBoxRight, m.width / 2) + 4;
      const sy = Math.min(h / (up + down + 4), w / width * 1.75), sx = Math.min(w / width, sy * 1.18);
      g.save(); g.translate(x, y + (up - down) * sy / 2); g.scale(sx, sy);
      g.lineJoin = 'round'; g.strokeStyle = '#fff'; g.lineWidth = 2.4; g.strokeText(t, 0, 0); g.fillText(t, 0, 0); g.restore();
      return;
    }
    g.save(); g.translate(x, y + (up - down) / 2 * Math.min(s, 1.15)); g.scale(Math.max(s, Math.min(s * 1.25, w / m.width)), s); g.fillText(t, 0, 0); g.restore(); };
  function draw(kind, text) {
    g.setTransform(1, 0, 0, 1, 0, 0); g.fillStyle = '#000'; g.fillRect(0, 0, W, H); g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'alphabetic'; g.setTransform(W / 512, 0, 0, W / 512, 0, 0);
    const [shape, street] = kind.split('@'), bold = street !== undefined;
    kind = shape;
    text = text.normalize('NFC');
    const h = hashOf(text), font = FONTS[bold ? 0 : h % 4], T = bold || h >> 4 & 1 ? t => t.toLocaleUpperCase('vi') : t => t;
    if (kind === 'digits') { [...DIGITS].forEach((d, i) => { g.font = '700 58px Arial, Roboto, sans-serif'; const w = g.measureText(d).width; g.save(); g.translate(i % 16 * 32 + 16, (i >> 4) * 64 + 53); g.scale(Math.min(1, 29 / w), 1); g.fillText(d, 0, 0); g.restore(); }); }
    else if (kind === 'street') { const alley = text.match(/^(Hẻm \S+) (?:Đường )?(.+)$/u), [a, b] = alley ? [alley[1], alley[2]] : ['Đường', text.replace(/^Đường /u, '')]; if (alley) { fit(a.toUpperCase(), FONTS[0], 256, 40, 470, 58); fit(b.toLocaleUpperCase('vi'), FONTS[0], 256, 97, 470, 32); } else { fit(a.toUpperCase(), FONTS[0], 256, 26, 200, 27); fit(b.toLocaleUpperCase('vi'), FONTS[0], 256, 82, 480, 62); } g.strokeStyle = '#fff'; g.lineWidth = 4; g.strokeRect(6, 6, 500, 116); }
    else if (kind === 'blade') {                           // hung upright: x runs down the blade
      const short = text.replace(KIND, ''), t = short.length > 1 && text.length > 14 && plain(short) !== 'vung tau' ? short : text;
      if (t.length < 9 && !t.includes(' ')) { const s = 480 / t.length; g.translate(0, 128); g.rotate(-Math.PI / 2); [...t.toLocaleUpperCase('vi')].forEach((ch, i) => fit(ch, FONTS[0], 64, 16 + s * (i + .5), 92, s * .84)); }
      else { const l = t.length > 20 ? linesOf(t).map(q => q[0]) : [t]; l.forEach((q, i) => fit(q.toLocaleUpperCase('vi'), FONTS[h % 2 ? 0 : 2], 256, 128 * (i + .5) / l.length, 480, 92 / l.length)); }
    } else if (kind[0] === 'b' && kind !== 'board') {      // "b2.5": aspect of the board; "b2.5s": the lowest fifth is left for a band of the other colour
      const A = parseFloat(kind.slice(1)), V = 128 * A, foot = kind.endsWith('s') ? 25 : 0, high = 128 - foot, w = bold ? V * .946 : V - 22; g.setTransform(W / V, 0, 0, W / 512, 0, 0); g.font = font.replace('{}', 100);
      const size = L => Math.min(...L.map(([t, k]) => Math.min(w / g.measureText(T(t)).width, (high - 14) * k / 86) * (k < .31 ? 1.9 : 1))), L = layouts(text).sort((a, b) => size(b) - size(a))[0];
      let y = 7; for (const [t0, k] of L) { const t = L.length > 1 ? t0.replace(/^[-–|,] ?| ?[-–|,]$/g, '') : t0; const q = (high - 14) * k; fit(T(t), font, V / 2, y + q / 2, w, q * (bold ? .93 : L.length > 1 ? .86 : .74), bold); y += q; }
      if (street && foot) fit(T(street), font, V / 2, 116, w, 16, true);
    } else { const L = linesOf(text); let y = 9; for (const [t, k] of L) { const q = 110 * k; fit(T(t), font, 256, y + q / 2, 478, q - (L.length > 1 ? 7 : 26)); y += q; } }
    const px = g.getImageData(0, 0, W, H).data; let a = mips[0].t.image.data;
    for (let y = 0; y < H; y++) for (let x = 0, i = (H - 1 - y) * W, j = y * W * 4; x < W; x++) a[i + x] = px[j + x * 4];      // v up
    for (let k = 1; k < mips.length; k++) { const { w, h: hh, t } = mips[k], p = mips[k - 1], b = t.image.data, sx = p.w > 1 ? 1 : 0, sy = p.h > 1 ? p.w : 0; for (let y = 0; y < hh; y++) for (let x = 0; x < w; x++) { const i = (sy ? y * 2 : y) * p.w + (sx ? x * 2 : x); b[y * w + x] = a[i] + a[i + sx] + a[i + sy] + a[i + sx + sy] + 2 >> 2; } a = b; }
  }
  const upload = layer => { to.set(0, 0, layer); mips.forEach((m, k) => renderer.copyTextureToTexture(m.t, tex, null, to, 0, k)); };
  return { tex, lent, get missed() { return missed; },
    begin(r) { if (renderer === r) return; renderer = r; renderer.initTexture(tex); tex.generateMipmaps = false; draw('digits', ''); upload(0); },      // layer 0: figures of the house numbers; layer 1 stays blank
    take(kind, text) { const k = `${kind}|${text}`; let e = lent.get(k); if (!e) { if (!free.length) { missed++; return 0; } e = { k, layer: free.pop(), n: 0 }; lent.set(k, e); draw(kind, text); upload(e.layer); } e.n++; return e; },
    give(e) { if (e && !--e.n) { lent.delete(e.k); free.push(e.layer); } } };
}
export const DIGITS = '0123456789/-ABCDEFGHIJKLMNOPQRST';   // 32 cells of 32 x 64 in layer 0
// What stands inside a shop. 0-11 are the trades of scripts/place_names.mjs, the others are told apart here by the words on the sign.
export const BIKES = 12, GARAGE = 13, CLINIC = 14, HOME = 15, FURNITURE = 16, PHONES = 17, COUNTERS = 18, STOCK = 19, LIVING = 20;
export const LOTTERY = 21, COPY = 22, RICE = 23, FISHING = 24, GOLD = 25, MATERIALS = 26, BAKERY = 27, ROOM = 28, BOOKS = 29, APPLIANCES = 30, GOODS = 31;

// A photo has no independent business category. The coarse place index folds
// accents (quần / quán, phố / phở, máy / may), so read the original words.
const trades = new Map();
let longest = 0;
function words(id, list) {
  for (const phrase of list.split('|')) {
    trades.set(phrase, id);
    longest = Math.max(longest, phrase.split(' ').length);
  }
}
words(LOTTERY, 'đại lý vé số|đại lý xổ số|vé số|xổ số');
words(COPY, 'photocopy|photo copy|photo in|in ấn|in màu|sao chụp');
words(BOOKS, 'nhà sách|văn phòng phẩm|dụng cụ học sinh|hiệu sách');
words(RICE, 'tiệm gạo|cửa hàng gạo|đại lý gạo|vựa gạo|gạo sạch|gạo ngon|gạo sỉ');
words(FISHING, 'ngư lưới cụ|đồ câu|dụng cụ câu cá|dây thừng|ngư cụ');
words(GOLD, 'tiệm vàng|tiệm bạc|vàng bạc|kim hoàn|trang sức|doji|pnj|jewelry');
words(MATERIALS, 'vật liệu xây dựng|vlxd|đá hoa cương|xi măng|gạch men|gạch ốp|sắt thép|tôn thép|nhôm kính|kính xây dựng|sơn nước|đại lý sơn|cửa hàng sơn|sơn dulux|dongtam showroom');
words(BAKERY, 'bakery|tiệm bánh|lò bánh|bánh mì|bánh kem|bánh ngọt|bông lan|bánh trung thu');
words(COUNTERS, 'kính thuốc|mắt kính|kính mắt|optical|optic|salem optical|đồng hồ|yến sào|sâm hàn|cheong kwan|hasaki|guardian|thefaceshop|perfume|ninaperfume|mỹ phẩm');
words(CLINIC, 'nha khoa|dental|phòng khám|clinic|bác sĩ|bệnh viện|trạm y tế|vật lý trị liệu|thú y|diag|hospital');
words(GARAGE, 'garage|gara|ô tô|oto|auto|rửa xe|lốp xe|vỏ xe|vá lốp|bridgestone|castrol|denso|mazda|kia|hyundai|toyota|mitsubishi|vinfast|giữ xe|đậu xe|thaco');
words(BIKES, 'honda|yamaha|piaggio|suzuki|vespa|xe máy|xe đạp|xe điện|sửa xe|vá xe|motor|motors|motorbike|pega|giant|ắc quy|pinaco|bike');
words(PHONES, 'viettel|vinaphone|mobifone|cellphone|cellphones|dienthoaivui|yesmobile|mobile|phone|fpt shop|thegioididong|thế giới di động|telecom|điện thoại|đtdđ|iphone|oppo|apple|laptop|máy tính|camera');
words(FURNITURE, 'nội thất|sofa|nệm|vuanệm|everon|phòng tắm|home decor|gỗ|cơ sở mộc|ghế massage|latex|locknlock|furniture|liên á');
words(6, 'inox|đồ sắt|cửa sắt|điện nước|tiệm điện|điện cơ|vật tư|nhôm|cơ khí|phế liệu|gas|kin long|nhựa tiền phong|kim khí|ngũ kim|ống nước');
words(5, 'nhà thuốc|quầy thuốc|thuốc tây|pharmacy|pharmacity|long châu|an khang');
words(10, 'hoa tươi|hoa kiểng|tiệm hoa|shop hoa|điện hoa|flower|flowers');
words(4, 'quần áo|thời trang|nhà may|tiệm may|may đo|áo dài|boutique|mattana|adam store|canifa|routine|elise|ivy moda|juno|160store|couple tx|mlb|adidas|skechers|li ning|biti|bitis|salem|yame|mwc|tokyolife|vitimex|bibione|cardina|giày|my shoes|fashion|lug');
words(9, 'ngân hàng|acb|bidv|scb|pvi|fwd|công chứng|công ty|tnhh|nhà đất|văn phòng|trụ sở|cầm đồ|express|vietnam airlines|phương trang|du lịch|travel|bảo hiểm');
words(8, 'tóc|salon|barber|barbershop|nail|nails|spa|massage|beauty|gội đầu|thẩm mỹ viện|makeup');
words(7, 'khách sạn|nhà nghỉ|nhà khách|hotel|motel|homestay|hostel|resort|villa|apartment');
words(11, 'karaoke|bar|bia|beer|billiards|billiard|phòng trà|pub|tavern|night club');
words(2, 'tạp hóa|tạp hoá|siêu thị|bách hóa|bách hoá|cửa hàng tự chọn|food mart|mart|winmart|vinmart|familymart|circle k|gs25|ministop|minimart|thực phẩm|vinamilk|đặc sản');
words(1, 'cà phê|café|cafe|coffee|trà sữa|tea|chè|kem|sinh tố|rau má|giải khát|phúc long|trung nguyên legend|mixue|phê la|koi thé|orientkafe|trà cung đình');
words(3, 'hải sản|vựa cua|seafood|ghẹ');
words(0, 'quán|nhà hàng|seafood restaurant|restaurant|quán hải sản|nhà hàng hải sản|bún|phở|cơm|bánh|bánh đức|bánh canh ghẹ|lẩu|nướng|bbq|mì|hủ tiếu|hủ tíu|cháo|pizza|sushi|bếp chay|ăn vặt|xôi|food|ốc|bê thui|gà ta|vịt quay|hột vịt|dê|kfc|lotteria|jollibee');
words(APPLIANCES, 'siêu thị điện máy|điện máy|điện lạnh|máy lọc nước|điện tử|nguyenkim|rinnai|tivi');
words(ROOM, 'thang máy|văn hóa|khu phố');

export function insideOf(text, trade, read) {
  // Preserve known categories for mapped places without a photographed board.
  if (!read && [0, 1, 3, 7, 8, 11].includes(trade)) return trade;
  const tokens = text.normalize('NFC').toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? [];
  for (let n = Math.min(longest, tokens.length); n; n--) {
    for (let i = 0; i + n <= tokens.length; i++) {
      const id = trades.get(tokens.slice(i, i + n).join(' '));
      if (id != null) return id;
    }
  }
  if (tokens.some(t => /^[a-z]*bank$/.test(t))) return 9;
  if (read && tokens.length) return ROOM;
  return trade >= 0 && trade < 12 ? trade : ROOM;
}
const seq = s => () => (s = Math.imul(s ^ s >>> 15, 0x2C1B3C6D) + 0x9E3779B1 | 0, (s >>> 8) / 16777216);

// Two layers a kind: the back of the shop, then what stands in front (alpha cut out). As in the photos: deep, full rooms in dull colours, tubes on the ceiling. A lamp is kept as alpha 0 in the first layer.
export function goodsArray() {
  const S = 256, data = new Uint8Array(S * S * 4 * GOODS * 2), c = document.createElement('canvas'); c.width = c.height = S;
  const g = c.getContext('2d', { willReadFrequently: true });
  const WALL = ['#a9a48c', '#4a3a2e', '#8f918c', '#7f9698', '#b9b2ae', '#d3dad8', '#7d7d7a', '#b79f7c', '#bfb2ae', '#c3c8c8', '#a89f8e', '#2c2222', '#9a9d9c', '#6f7070', '#cfd8d8', '#b3b096', '#b8ab98', '#ccd0d2', '#c8bda8', '#96958a', '#a9b5a8'];
  const PACK = ['#b8352c', '#c9912e', '#2f6a94', '#3f7d4c', '#d8d2c0', '#8a4a34', '#d9c25a', '#5d5f63', '#a8506a', '#e4e0d6', '#46536e', '#c66b35'];
  for (let i = 0; i < GOODS * 2; i++) {
    const r = seq(i * 131 + 3), t = i % GOODS, box = (x, y, w, h, f) => { g.fillStyle = f; g.fillRect(x, y, w, h); }, dot = (x, y, q, f) => { g.fillStyle = f; g.beginPath(); g.arc(x, y, q, 0, 7); g.fill(); }, pick = a => a[Math.floor(r() * a.length)];
    const row = (x0, x1, y, h, set = PACK, w = 9) => { for (let x = x0; x < x1 - 2;) { const e = Math.min(x1 - x, w * (.5 + r())), f = pick(set), n = r() < .5 ? 2 : 1; for (let k = 0; k < n && x < x1 - 2; k++, x += e + .6) { const q = h * (.72 + r() * .28), v = Math.min(e, x1 - x); box(x, y - q, v, q, f); box(x, y - q * .62, v, q * .2, r() < .5 ? '#ffffff50' : '#00000040'); } } };
    const shelves = (x0, x1, y0, y1, n, set, w, wood = '#5c574e') => { box(x0, y0, x1 - x0, y1 - y0, '#26231f'); const d = (y1 - y0) / n; for (let k = 0; k < n; k++) { row(x0 + 2, x1 - 2, y0 + d * (k + 1) - 3, d - 7, set, w); box(x0, y0 + d * (k + 1) - 3, x1 - x0, 3, wood); } };
    const bike = (x, y, s, f) => { dot(x, y, 12 * s, '#141416'); dot(x, y, 6 * s, '#777c80'); dot(x + 46 * s, y, 12 * s, '#141416'); dot(x + 46 * s, y, 6 * s, '#777c80'); g.fillStyle = f; g.beginPath(); g.moveTo(x - 6 * s, y - 14 * s); g.lineTo(x + 4 * s, y - 36 * s); g.lineTo(x + 12 * s, y - 34 * s); g.lineTo(x + 14 * s, y - 14 * s); g.lineTo(x + 26 * s, y - 24 * s); g.lineTo(x + 56 * s, y - 26 * s); g.lineTo(x + 50 * s, y - 8 * s); g.lineTo(x + 14 * s, y - 5 * s); g.fill(); box(x + 24 * s, y - 31 * s, 30 * s, 6 * s, '#1b1b1d'); box(x - 2 * s, y - 42 * s, 12 * s, 4 * s, '#26272a'); };
    const tyre = (x, y, q) => { dot(x, y, q, '#17171a'); dot(x, y, q * .56, '#54565a'); }, chair = (x, y, f) => { box(x, y, 20, 5, f); box(x, y - 22, 4, 24, f); box(x + 1, y + 5, 3, 22, f); box(x + 16, y + 5, 3, 22, f); };
    const lamp = (x, y, w, h = 5) => box(x, y, w, h, '#fffefd');
    const oval = (x, y, w, h, f) => { g.fillStyle = f; g.beginPath(); g.ellipse(x, y, w, h, 0, 0, 7); g.fill(); };
    const steel = '#c9d1d3', white = '#faf8ed', red = '#cb1931', ink = '#25262a';
    const gradient = (x, w, a, b, c) => {
      const f = g.createLinearGradient(x, 0, x + w, 0);
      f.addColorStop(0, a); f.addColorStop(.42, b); f.addColorStop(1, c); return f;
    };
    const rack = (x, y, w, h, fill) => {
      box(x, y, w, h, fill);
      for (const a of [x, x + w - 3]) box(a, y, 3, h, steel);
      for (const b of [y, y + h - 3]) box(x, b, w, 3, white);
      box(x + 5, y + 3, w * .11, h - 6, '#ffffff28');
    };
    const rolls = (x, y, n, colors) => {
      for (let k = 0; k < n; k++) {
        const a = x + (k % 4) * 20 + (k >> 2) % 2 * 6, b = y - (k >> 2) * 18;
        dot(a, b, 10, pick(colors)); dot(a, b, 6, '#292d30'); dot(a + 1, b - 2, 4, '#101215');
      }
    };
    const garments = (x, y) => {
      box(x, y, 100, 3, steel);
      for (const a of [x, x + 97]) box(a, y, 3, 256 - y, '#999896');
      for (let k = 0; k < 8; k++) {
        const a = x + 5 + k * 11, h = 54 + r() * 25, f = pick(['#eee1d4', '#345479', '#be6154', '#303446', '#c6ab8a', '#819b94']);
        box(a + 6, y, 2, 10, steel);
        g.fillStyle = f; g.beginPath(); g.moveTo(a + 7, y + 7);
        for (const [u, v] of [[18, 17], [20, 30], [15, 32], [15, h], [0, h], [1, 31], [-4, 29], [-2, 16]]) g.lineTo(a + u, y + v);
        g.fill(); box(a + 1, y + 23, 3, h - 23, '#0003');
      }
    };
    const tickets = (x, y, n, m) => {
      box(x - 3, y - 3, n * 14 + 5, m * 9 + 5, '#871621');
      for (let j = 0; j < m; j++) for (let k = 0; k < n; k++) {
        const a = x + k * 14, b = y + j * 9;
        box(a, b, 13, 8, pick(['#ffd75c', '#ffdbbb', '#f9abb9', '#a8ddd1', white]));
        box(a + 1, b + 2, 4, 5, red); box(a + 6, b + 3, 6, 2, '#924134');
      }
    };
    const books = (x, y, n) => {
      for (let j = 0; j < n; j++) {
        for (let k = 0; k < 14; k++) {
          const a = x + k * 6, b = y + j * 33, h = 19 + r() * 11;
          box(a, b - h, 5, h, pick(PACK)); box(a, b - 7, 5, 3, white);
        }
        box(x, y + j * 33, 84, 3, '#af957a');
      }
    };
    const loaves = (y, n) => {
      for (let k = 0; k < n; k++) {
        const x = 26 + k * 24;
        oval(x, y, 11, 7, '#bc692e'); oval(x, y - 2, 10, 5, '#ffbc54');
        for (let a = -5; a <= 5; a += 5) box(x + a, y - 6, 2, 5, '#ffe5a2');
      }
    };
    g.clearRect(0, 0, S, S);
    if (i < GOODS) {
      box(0, 0, S, S, WALL[t] ?? '#b9b6a7'); box(0, 0, S, 26, '#55534e'); box(0, 214, S, 42, t === 5 || t === 14 || t === 17 || t === 9 ? '#8d8c86' : '#5b5349');
      if (t === 0) { box(0, 128, S, 86, '#7f8a7a'); box(150, 60, 92, 154, '#1d1b1a'); box(20, 56, 100, 38, '#8f2f24'); for (let k = 0; k < 4; k++) box(27 + k * 23, 61, 18, 28, pick(['#c98a3a', '#a8482a', '#d9c49a', '#6d7a3a'])); shelves(12, 128, 104, 160, 2, PACK, 7); box(160, 120, 76, 94, '#9aa0a2'); box(166, 90, 60, 28, '#3a3c3d'); box(210, 40, 16, 60, '#75797b'); }
      else if (t === 1) { box(0, 40, S, 6, '#2b2019'); shelves(30, 226, 62, 130, 2, ['#8a5a34', '#c9b48e', '#3d2a1e', '#6f7f6a', '#d8cdb8'], 6, '#7a5636'); box(20, 146, 216, 68, '#5a3c28'); for (let k = 0; k < 14; k++) box(22 + k * 15.4, 150, 1.5, 62, '#3b281b'); box(40, 128, 34, 18, '#85898b'); }
      else if (t === 2) { shelves(0, 84, 30, 224, 7, PACK, 6); shelves(86, 168, 30, 224, 7, PACK, 5); shelves(170, S, 30, 224, 7, PACK, 7); }
      else if (t === 3) { for (let k = 0; k < 4; k++) for (const y of [70, 140]) { box(4 + k * 63, y, 58, 60, '#2c3a3e'); box(8 + k * 63, y + 10, 50, 46, '#4b8690'); for (let q = 0; q < 9; q++) dot(12 + k * 63 + r() * 42, y + 36 + r() * 18, 3 + r() * 3, pick(['#8a4a2c', '#5b5a50', '#b59a7a'])); } }
      else if (t === 4) for (const y of [38, 128]) { box(0, y, S, 86, '#7a736d'); for (let k = 0; k < 4; k++) { box(6 + k * 63, y + 6, 54, 3, '#d0d0cc'); if (r() < .25) { box(24 + k * 63, y + 12, 18, 40, pick(['#d8d2c8', '#2a2c33', '#8f3c3c'])); continue; } for (let x = 8 + k * 63; x < 58 + k * 63; x += 4.5) box(x, y + 9, 4, 44 + r() * 26, pick(['#23252c', '#d9d4c8', '#8c8f94', '#7b3b3a', '#37506d', '#b89a78', '#5c6a55', '#c7b7bb'])); } }
      else if (t === 5) { shelves(4, 82, 36, 160, 6, ['#f0f0ec', '#4d8f6c', '#3f77a8', '#d9d9d2', '#c25a4a', '#e6cf83'], 5, '#e8ebea'); shelves(88, 168, 36, 160, 6, ['#f0f0ec', '#4d8f6c', '#3f77a8', '#d9d9d2', '#c25a4a'], 5, '#e8ebea'); shelves(174, 252, 36, 160, 6, ['#f0f0ec', '#5a8ab0', '#d9d9d2', '#c98a4a'], 5, '#e8ebea'); box(0, 160, S, 54, '#b9c2c0'); }
      else if (t === 6) { shelves(0, 120, 30, 220, 5, ['#6b5a44', '#7d8286', '#a8792e', '#3c4a58', '#8f3a2c', '#55524c'], 13); for (let k = 0; k < 9; k++) { const x = 132 + r() * 110, y = 44 + r() * 70; g.strokeStyle = pick(['#1f2022', '#3f5f8a', '#a03a2c', '#c9a03a']); g.lineWidth = 5; g.beginPath(); g.arc(x, y, 9 + r() * 6, 0, 7); g.stroke(); } for (let k = 0; k < 12; k++) box(126 + k * 10.5, 120 + r() * 30, 7, 100, pick(['#8f9497', '#6f7376', '#a08a5a', '#4f5458'])); }
      else if (t === 7) { box(0, 60, S, 154, '#a48b69'); box(150, 44, 90, 170, '#5d4630'); for (let k = 0; k < 9; k++) box(152 + k * 9, 200 - k * 17, 84 - k * 9, 5, '#c9b79a'); box(20, 70, 110, 66, '#4a3626'); for (let k = 0; k < 3; k++) { dot(40 + k * 34, 92, 9, '#cfc6ae'); box(30 + k * 36, 108, 24, 18, '#7a5c3c'); } box(14, 150, 122, 64, '#6d4b2f'); box(10, 146, 130, 6, '#2f2620'); }
      else if (t === 8) { for (let k = 0; k < 3; k++) { box(12 + k * 84, 56, 62, 88, '#4f4844'); box(16 + k * 84, 60, 54, 80, '#8d9ba0'); box(24 + k * 84, 78, 18, 62, '#5f6a70'); box(8 + k * 84, 150, 70, 8, '#6f5442'); row(12 + k * 84, 74 + k * 84, 150, 14, ['#d8d2c8', '#8a3f55', '#3b3b40', '#b99a6a'], 5); } }
      else if (t === 9) { box(0, 44, S, 40, '#7d8b92'); box(20, 96, 60, 70, '#e3e2da'); for (let k = 0; k < 7; k++) box(26, 104 + k * 8, 30 + r() * 18, 2.5, '#8f9298'); box(110, 92, 130, 76, '#8fa0a6'); box(0, 168, S, 46, '#8a7458'); for (let k = 0; k < 4; k++) { box(26 + k * 60, 146, 26, 18, '#1f2225'); } }
      else if (t === 10) { shelves(0, 126, 34, 214, 5, ['#b9434f', '#d9a83a', '#4b7f8f', '#e2dccd', '#6c8f4c', '#8a5a8c', '#c97a4a'], 6, '#8a6f50'); shelves(130, S, 34, 214, 5, ['#c25a6a', '#d9c25a', '#3f6b8a', '#e2dccd', '#6c8f4c', '#7a4a3a'], 9, '#8a6f50'); }
      else if (t === 11) { shelves(24, 232, 56, 136, 3, ['#7a5a2a', '#3d5a34', '#8a3a24', '#c9a45a', '#2f3b4c'], 4, '#6a4526'); box(10, 150, 236, 64, '#33201a'); box(6, 146, 244, 5, '#7a5230'); }
      else if (t === BIKES) { shelves(0, S, 32, 92, 2, ['#8a8d90', '#b03a2c', '#3a3d42', '#d9d4c4', '#3f6a94'], 9); for (let k = 0; k < 8; k++) tyre(18 + k * 32, 112, 14); for (let k = 0; k < 4; k++) bike(18 + k * 62, 200, .95, pick(['#9c1f22', '#24405f', '#d5d5d2', '#26272a', '#6d7376'])); }
      else if (t === GARAGE) { box(0, 26, S, 188, '#4b4c4b'); for (let k = 0; k < 6; k++) box(k * 46, 26, 3, 188, '#2f3030'); shelves(0, 70, 60, 150, 3, ['#8a2f26', '#5a5d60', '#b08a34', '#2f4a66'], 9); for (let k = 0; k < 5; k++) tyre(92 + k * 33, 60, 15); box(96, 150, 130, 38, '#9ea3a6'); g.fillStyle = '#7f868b'; g.beginPath(); g.moveTo(112, 152); g.lineTo(130, 118); g.lineTo(192, 118); g.lineTo(210, 152); g.fill(); box(134, 123, 54, 26, '#22282c'); box(100, 158, 20, 9, '#e2e2da'); box(202, 158, 20, 9, '#e2e2da'); box(126, 160, 70, 18, '#26292b'); tyre(116, 190, 13); tyre(206, 190, 13); }
      else if (t === CLINIC) { box(0, 120, S, 94, '#9fb9b8'); box(150, 50, 80, 164, '#e6ebea'); box(158, 60, 64, 150, '#b9cbd0'); box(20, 56, 96, 54, '#e8e8e2'); for (let k = 0; k < 6; k++) box(28, 64 + k * 7, 30 + r() * 44, 2.5, '#7d929a'); for (let k = 0; k < 5; k++) chair(10 + k * 27, 186, '#4a6f88'); }
      else if (t === HOME) { box(20, 44, 74, 50, '#6a2c20'); box(26, 50, 62, 38, '#a8792e'); dot(57, 70, 12, '#d9b26a'); box(112, 60, 60, 154, '#3b2a20'); box(118, 66, 48, 148, '#22201d'); box(182, 70, 66, 144, '#6b4a30'); box(186, 76, 28, 64, '#8a9396'); box(217, 76, 27, 64, '#7d8588'); box(6, 128, 96, 86, '#5b3f2a'); box(20, 108, 62, 40, '#17181a'); bike(120, 204, 1, '#2b3f5a'); bike(178, 206, 1, '#8f2a26'); }
      else if (t === FURNITURE) { box(0, 40, S, 100, '#9c8f7d'); for (let k = 0; k < 3; k++) box(14 + k * 82, 52, 60, 44, pick(['#5a6f78', '#b8a27a', '#7a4d3a', '#cfc7b6'])); box(6, 128, 116, 86, '#6b5a4a'); box(6, 128, 116, 24, '#c9bda8'); box(136, 100, 50, 114, '#5a3d28'); box(192, 116, 58, 98, '#8a6a48'); row(140, 250, 100, 20, ['#d8d2c8', '#4f5a55', '#a88a5a'], 8); }
      else if (t === PHONES) { for (let k = 0; k < 4; k++) { box(6 + k * 63, 40, 56, 68, pick(['#2a4f7c', '#a8322c', '#d9dcdc', '#2b2d31'])); box(12 + k * 63, 48, 44, 34, '#9fb4c0'); } shelves(0, S, 114, 170, 2, ['#e6e6e2', '#2b2d31', '#8fa3b0', '#c9c9c4', '#33547c'], 8, '#dfe2e2'); }
      else if (t === COUNTERS) { shelves(6, 124, 44, 150, 4, ['#c98a4a', '#e2d3b0', '#a8522c', '#d9b25a', '#efe9da'], 8, '#d9cbb0'); shelves(132, 250, 44, 150, 4, ['#c98a4a', '#e2d3b0', '#8a5a3a', '#d9b25a', '#efe9da'], 6, '#d9cbb0'); box(0, 160, S, 54, '#7a6148'); }
      else if (t === LIVING) { box(0, 150, S, 64, '#8a8f86'); box(84, 40, 88, 12, '#6a2c20'); box(90, 52, 76, 40, '#7a3524'); for (let k = 0; k < 3; k++) box(98 + k * 22, 60, 15, 24, ['#d9b26a', '#c9c2b2', '#d9b26a'][k]); dot(96, 98, 4, '#c8352c'); dot(160, 98, 4, '#c8352c'); box(96, 118, 66, 40, '#141518'); box(76, 160, 106, 36, '#5b3f2a'); for (let k = 0; k < 3; k++) box(80 + k * 34, 165, 30, 26, '#4a3220'); box(196, 58, 54, 156, '#24211e'); for (let k = 0; k < 8; k++) box(196 + k * 3, 206 - k * 18, 54 - k * 3, 5, '#a89f8e'); box(6, 70, 58, 144, '#7d8a90'); box(10, 76, 50, 64, '#93a3a9'); box(10, 144, 50, 66, '#86959b'); }
      else if (t === LOTTERY) {
        box(0, 110, S, 104, '#8e8781'); box(22, 62, 60, 152, ink);
        box(104, 51, 127, 37, red); box(104, 84, 127, 4, '#efb846');
        tickets(118, 110, 7, 5);
      } else if (t === COPY || t === BOOKS) {
        box(0, 30, S, 184, '#3f4341'); books(4, 78, 5); books(166, 78, 5);
        box(82, 136, 94, 78, '#755e4c'); box(91, 102, 52, 31, ink); box(95, 105, 44, 24, '#748f9c');
      } else if (t === RICE || t === MATERIALS) {
        box(0, 40, S, 174, '#484440'); box(98, 56, 74, 158, '#222321');
        for (const x of [5, 174]) for (let j = 0; j < 7; j++) {
          const a = x + r() * 6, y = 205 - j * 17;
          oval(a + 36, y, 38, 12, t === RICE ? pick(['#9eb687', '#ede5c6', '#dfdace']) : '#a29d8b');
          box(a + 8, y - 4, 54, 7, t === RICE ? '#53885a' : '#635d56');
        }
      } else if (t === FISHING) {
        box(0, 32, S, 182, '#393634');
        for (let x = 12; x < 250; x += 30) {
          box(x, 28, 2, 34, steel);
          for (let k = 0; k < 4; k++) oval(x, 64 + k * 8, 13 - k, 18, pick(PACK));
          oval(x, 80, 5, 15, ink);
        }
        for (let x = 0; x < 256; x += 42) for (let y = 126; y < 212; y += 18) box(x, y, 40, 16, pick(PACK));
      } else if (t === GOLD) {
        box(0, 28, S, 186, '#60262b');
        for (let x = 24; x < 256; x += 42) {
          box(x - 18, 61, 37, 88, '#381d20'); oval(x, 112, 15, 26, '#efe0c2');
          oval(x, 98, 12, 22, '#d59226'); oval(x, 96, 10, 20, '#fff4d8'); dot(x, 121, 3, '#ffdf67');
        }
      } else if (t === BAKERY) {
        box(0, 28, S, 186, '#422720');
        for (const y of [74, 106, 138, 170]) { loaves(y, 9); box(0, y + 7, S, 4, '#e0b77f'); }
      } else if (t === APPLIANCES) {
        box(0, 34, S, 180, '#515659');
        for (const y of [49, 115]) for (const x of [5, 89, 173]) {
          box(x, y, 78, 54, ink); box(x + 3, y + 3, 72, 47, gradient(x, 78, '#223442', '#618697', '#152736'));
          box(x + 31, y + 54, 16, 4, ink); box(x, y + 58, 81, 4, steel);
        }
      } else if (t === ROOM) {
        box(0, 122, S, 92, '#89887e'); box(148, 48, 75, 166, '#605e54'); box(154, 54, 63, 160, '#33332f');
        box(19, 70, 87, 60, '#707977'); box(61, 70, 4, 60, '#aead9f');
      }
      else { for (let k = 0; k < 26; k++) { const w = 26 + r() * 34, h = 20 + r() * 26; box(r() * 230, 200 - r() * 130, w, h, pick(['#8f7450', '#a8895c', '#75624a', '#5f6a70', '#c9c2b0', '#4a5a6a'])); } box(0, 196, S, 20, '#4a4238'); box(196, 60, 54, 154, '#2a2622'); }
      const s = g.createLinearGradient(0, 0, 0, S); s.addColorStop(0, '#0008'); s.addColorStop(.25, '#0000'); s.addColorStop(.7, '#0002'); s.addColorStop(1, '#0007'); g.fillStyle = s; g.fillRect(0, 0, S, S);
      if (t === 1 || t === 11) for (let k = 0; k < 4; k++) lamp(40 + k * 56, 40, 8, 8); else { lamp(30, 16, 74); lamp(152, 16, 74); }
      if (t === 9 || t === PHONES || t === 5 || t === 18 || t === GOLD || t === BAKERY) lamp(4, 30, 248, 3);
    } else if (t === LOTTERY) {
      box(36, 189, 184, 67, gradient(36, 184, '#94112c', '#eb1937', '#9e1028'));
      box(36, 198, 184, 4, '#ffd475'); box(36, 241, 184, 5, '#ffce68');
      box(30, 181, 196, 9, '#ec3950'); box(30, 180, 196, 3, white);
      rack(40, 147, 106, 33, '#6d808588'); tickets(45, 151, 7, 3); tickets(164, 160, 3, 2);
      for (const x of [56, 182]) box(x, 206, 16, 30, '#90112a');
    } else if (t === COPY || t === BOOKS) {
      if (t === COPY) {
        box(15, 137, 76, 116, '#b8bfc4'); box(22, 117, 54, 18, '#d8dad8'); box(35, 113, 46, 6, '#858b90');
        box(12, 132, 84, 6, ink); box(12, 139, 88, 15, white); box(63, 142, 28, 9, '#355366');
        box(20, 154, 54, 30, ink); box(24, 178, 42, 5, white);
        for (const y of [186, 206, 226]) { box(18, y, 69, 18, '#edf0e9'); box(43, y + 2, 22, 4, '#81888a'); }
      } else { box(6, 110, 90, 146, ink); books(9, 146, 4); }
      box(147, 183, 103, 73, '#79614b'); box(143, 181, 112, 6, '#bda077');
      for (let j = 0; j < 5; j++) { box(187, 171 - j * 10, 55, 9, white); box(187, 175 - j * 10, 55, 3, pick(PACK)); }
      box(155, 166, 16, 15, '#28548c'); row(156, 170, 166, 17, PACK, 3);
    } else if (t === RICE) {
      for (const x of [12, 60, 146, 196]) {
        const y = 174 + r() * 26, f = pick(['#c5dcb5', '#f3eddb', '#dbdfdf']);
        box(x, y, 45, 256 - y, gradient(x, 45, '#928a76', f, '#a99e88'));
        box(x, y + 23, 45, 9, '#417d60'); box(x + 4, y + 35, 37, 3, '#bc4e39');
        oval(x + 22, y, 23, 11, f); oval(x + 22, y, 19, 8, '#bc9f6c'); oval(x + 22, y - 3, 17, 8, '#ffefc8');
        for (let k = 0; k < 26; k++) dot(x + 10 + r() * 24, y - 7 + r() * 9, 1, '#af945b88');
        box(x + 16, y - 24, 2, 21, ink); box(x + 8, y - 25, 19, 12, white);
      }
      for (const x of [26, 77]) { box(x, 218, 49, 38, '#376896'); box(x, 218, 49, 5, '#729cc3'); oval(x + 24, 217, 22, 5, '#fbebc5'); }
    } else if (t === FISHING || t === 6 || t === MATERIALS) {
      const fish = t === FISHING;
      for (let k = 0; k < 9; k++) {
        const x = 172 + k * 9, y = 68 + r() * 77;
        box(x, y, fish ? 4 : 8, 256 - y, fish ? '#ad7d3d' : gradient(x, 8, '#606b72', steel, '#677078'));
        box(x, 189, 8, 6, red);
      }
      rolls(165, 246, 15, fish ? PACK : [steel, '#6e97b4', '#535962']);
      if (t === MATERIALS) {
        for (let k = 0; k < 5; k++) { box(4 + k * 12, 110 + k * 18, 56, 148, '#665a50'); box(6 + k * 12, 113 + k * 18, 52, 145, pick(['#b09d88', steel, '#ded4bb'])); }
      } else for (let k = 0; k < 4; k++) {
        const y = 232 - k * 25;
        box(10, y, 65, 24, fish ? [red, '#ffb92c', '#2444ac', red][k] : '#767b80');
        box(8, y, 69, 5, fish ? '#ffc638' : steel); box(26, y + 9, 33, 6, '#0004');
      }
    } else if (t === GOLD || t === BAKERY) {
      box(9, 218, 238, 38, '#801a26'); rack(9, 139, 238, 86, '#452c28');
      for (const y of [161, 187, 213]) {
        if (t === BAKERY) loaves(y, 9);
        else for (let x = 24; x < 242; x += 17) {
          oval(x, y, 7, 8, '#ffcc49'); oval(x, y - 1, 5, 6, '#5d2524'); dot(x + 3, y - 6, 2, white);
        }
        box(10, y + 7, 235, 2, '#ffeebc');
      }
      for (const x of [84, 168]) box(x, 140, 3, 85, steel);
    } else if (t === APPLIANCES) {
      box(12, 90, 72, 166, gradient(12, 72, '#899194', steel, '#909798'));
      box(12, 148, 72, 4, ink); box(20, 159, 4, 27, '#55595c'); box(56, 99, 19, 24, '#4a8992');
      box(157, 163, 86, 93, white); box(162, 168, 76, 13, steel); dot(175, 174, 5, ink);
      dot(200, 216, 29, '#9b9fa2'); dot(200, 216, 24, '#324353'); dot(192, 207, 8, '#ffffff38');
    } else if (t === ROOM) {
      box(24, 192, 84, 6, '#866449'); for (const x of [30, 96]) box(x, 198, 5, 58, '#594436');
      chair(119, 225, '#535b61');
    } else if (t === 0) {
      for (const x of [16, 82]) { dot(x, 248, 8, ink); dot(x, 248, 4, steel); }
      rack(8, 87, 84, 85, '#80a6ae55'); box(5, 84, 90, 6, steel);
      for (const y of [121, 158]) {
        for (let x = 21; x < 90; x += 19) { oval(x, y - 4, 8, 9, pick(['#d48235', '#a84622', '#8faa53'])); oval(x, y + 1, 10, 3, white); }
        box(9, y + 4, 82, 3, steel);
      }
      box(8, 170, 84, 70, gradient(8, 84, '#899294', white, '#82949b'));
      for (const x of [110, 185]) {
        box(x, 182, 60, 6, steel); box(x + 5, 188, 3, 68, steel); box(x + 52, 188, 3, 68, steel);
        box(x + 25, 168, 8, 14, red); oval(x + 42, 178, 9, 4, white);
        for (const a of [x - 7, x + 43]) chair(a, 228, x === 110 ? '#b83928' : '#50833b');
      }
    } else if (t === 1) {
      for (const x of [30, 160]) {
        oval(x + 29, 199, 34, 6, '#977354'); box(x + 26, 204, 5, 52, ink);
        for (const a of [x + 13, x + 38]) { box(a, 184, 9, 14, '#cdac7a'); box(a + 5, 177, 1, 12, white); }
        for (const a of [x - 21, x + 60]) {
          const f = x === 30 ? '#3e68ad' : '#ac382e';
          chair(a, 229, f); box(a, 202, 22, 6, f); box(a + 17, 207, 4, 23, f);
        }
      }
    } else if (t === 4) {
      garments(6, 112); garments(150, 112);
    } else if (t === 5) {
      box(18, 213, 220, 43, white); box(18, 225, 220, 7, '#258476');
      rack(18, 155, 220, 63, '#acced476');
      for (const y of [183, 211]) { row(24, 232, y, 19, [white, white, steel, '#65aca2'], 13); box(18, y, 220, 3, white); }
      box(53, 124, 42, 26, ink); box(70, 148, 8, 7, ink);
    } else if (t === PHONES) {
      for (const x of [9, 151]) {
        box(x, 181, 96, 75, white); box(x, 190, 96, 7, red); box(x + 5, 202, 86, 43, '#667a89');
        row(x + 9, x + 87, 239, 30, [steel, white, '#22232a'], 11);
        for (let a = x + 5; a < x + 90; a += 22) {
          box(a + 4, 171, 6, 10, steel); box(a, 149, 14, 27, ink); box(a + 2, 151, 10, 21, pick(['#559bd5', '#fe695f', '#74bbab']));
        }
      }
    } else if (t === 8) {
      for (const x of [32, 163]) {
        box(x + 24, 207, 10, 43, steel); oval(x + 29, 250, 30, 5, steel);
        box(x, 151, 58, 61, ink); box(x + 14, 137, 30, 18, '#39393e');
        for (const a of [x - 7, x + 58]) box(a, 184, 7, 30, steel);
        box(x - 4, 205, 66, 12, '#434348'); box(x + 4, 156, 50, 5, '#ffffff24');
      }
    } else if (t === BIKES) {
      bike(91, 237, 1.45, '#c33425');
      for (let y = 241; y >= 170; y -= 15) { box(8, y, 53, 14, ink); box(10, y, 49, 3, '#54555a'); }
      box(194, 178, 56, 76, '#ac2a26'); for (let y = 184; y < 246; y += 13) box(200, y, 44, 3, steel);
    }
    else if (t === 11) for (let k = 0; k < 3; k++) { const x = 16 + k * 84; box(x, 178, 46, 6, '#5a3d28'); box(x + 20, 184, 5, 72, '#26211e'); box(x - 10, 168, 5, 88, '#33261d'); box(x - 10, 206, 20, 6, '#6b4a32'); box(x + 50, 168, 5, 88, '#33261d'); box(x + 36, 206, 18, 6, '#6b4a32'); }
    else if (t === 2) { shelves(8, 96, 128, 250, 4, PACK, 7); shelves(150, 250, 142, 250, 3, PACK, 9); for (let k = 0; k < 16; k++) box(4 + k * 16, 0, 8, 26 + r() * 20, pick(PACK)); }
    else if (t === 3) for (let k = 0; k < 5; k++) { const x = 4 + k * 50, y = 180 + (k % 2) * 14; box(x, y, 46, S - y, ['#5a7f8a', '#8a8f91'][k % 2]); for (let q = 0; q < 16; q++) dot(x + 6 + r() * 34, y + r() * 8, 4, pick(['#8a4a2c', '#6f7377', '#b59a7a'])); }
    else if (t === COUNTERS || t === 9) { const f = t === 9 ? '#6f5a42' : '#8a6a4a'; box(20, 178, 216, 78, f); if (t !== 9) { box(26, 184, 204, 40, '#59666a'); row(30, 226, 206, 15, t === 18 ? ['#c98a4a', '#e2d3b0', '#d9b25a'] : ['#e6e6e2', '#4d8f6c', '#33547c', '#2b2d31', '#c25a4a'], 7); row(30, 226, 223, 13, ['#e2d3b0', '#d9d9d2', '#5a6a78'], 7); } box(16, 174, 224, 5, '#e2e2dc'); }
    else if (t === STOCK) { for (let k = 0; k < 9; k++) { const w = 26 + r() * 30, h = 26 + r() * 60, x = (k < 5 ? r() * 60 : 160 + r() * 60); box(x, S - h, w, h, pick(['#a8895c', '#8f7450', '#5f6a70', '#c2b79c'])); box(x, S - h, w, 3, '#0004'); } }
    else if (t === 7) { box(6, 196, 92, 34, '#5a3c2c'); box(6, 172, 92, 26, '#6d4a36'); box(112, 216, 40, 6, '#3a2a20'); box(116, 222, 4, 34, '#3a2a20'); box(144, 222, 4, 34, '#3a2a20'); }
    else if (t === 10) for (let k = 0; k < 5; k++) { box(8 + k * 50, 200, 34, 56, ['#5b6f7a', '#8a5038', '#c9c2b2'][k % 3]); for (let q = 0; q < 18; q++) dot(8 + k * 50 + r() * 36, 160 + r() * 42, 6, q % 3 ? pick(['#b8405a', '#d9a83a', '#d9cfd4', '#a8322c']) : '#3f6a30'); }
    else if (t === GARAGE) { for (let k = 0; k < 4; k++) { box(4, 244 - k * 13, 44, 12, '#17171a'); box(4, 244 - k * 13, 44, 2, '#3a3a3e'); } for (let k = 0; k < 3; k++) { box(212, 244 - k * 13, 42, 12, '#17171a'); box(212, 244 - k * 13, 42, 2, '#3a3a3e'); } }
    else if (t === CLINIC) { box(150, 176, 96, 80, '#d5dddb'); box(146, 172, 104, 5, '#7f9a9c'); box(180, 150, 26, 20, '#23272a'); }
    else if (t === HOME) { bike(20, 240, 1.2, '#8f9396'); box(150, 196, 74, 6, '#6b4a30'); box(156, 202, 5, 54, '#4a3322'); box(212, 202, 5, 54, '#4a3322'); box(232, 176, 6, 80, '#4a3322'); }
    else if (t === LIVING) { box(14, 200, 84, 8, '#5b3422'); box(14, 176, 84, 5, '#5b3422'); for (let k = 0; k < 9; k++) box(16 + k * 9.6, 180, 3, 22, '#5b3422'); box(16, 208, 6, 48, '#4a2a1c'); box(90, 208, 6, 48, '#4a2a1c'); box(120, 214, 54, 6, '#6b4530'); box(126, 220, 5, 36, '#4a2a1c'); box(164, 220, 5, 36, '#4a2a1c'); box(214, 150, 4, 96, '#c9ccca'); dot(216, 146, 18, '#8fa0a4'); dot(216, 146, 14, '#5f6d72'); box(202, 246, 28, 6, '#c9ccca'); }
    else { box(10, 214, 110, 34, '#7f7364'); box(10, 190, 110, 26, '#948672'); box(150, 204, 80, 7, '#6b4a30'); box(158, 211, 6, 45, '#4a3322'); box(216, 211, 6, 45, '#4a3322'); }
    const px = g.getImageData(0, 0, S, S).data; if (i < GOODS) for (let k = 0; k < px.length; k += 4) if (px[k] === 255 && px[k + 1] === 254 && px[k + 2] === 253) px[k + 3] = 0;
    for (let y = 0; y < S; y++) data.set(px.subarray((S - 1 - y) * S * 4, (S - y) * S * 4), i * S * S * 4 + y * S * 4);      // v up
  }
  const t = new THREE.DataArrayTexture(data, S, S, GOODS * 2);
  Object.assign(t, { minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter, generateMipmaps: true, anisotropy: 4, needsUpdate: true });
  return freeAfterUpload(t);
}
