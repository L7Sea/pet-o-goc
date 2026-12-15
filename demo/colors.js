// Hồ sơ bé dùng chung cho cửa sổ bé, Xưởng của bé và trang tải: màu, dáng, kiểu, tính nết, mã bé.
// line: màu nét mắt nhắm, râu; lông tối thì tự sáng lên.
window.MEO_CAT_PRESETS = [
  { name: 'Tam thể', base: '#F8F6F2', p1: '#DF8B42', p2: '#1C1A19', tail: '#1C1A19', eye: '#C7A232', ear: '#F3B7B4', line: '#2B2523' },
  { name: 'Mướp cam', base: '#F4B26B', p1: '#D9782F', p2: '#C96A28', tail: '#D9782F', eye: '#8DB255', ear: '#F3B7B4', line: '#4A2E1A' },
  { name: 'Mèo mun', base: '#2E2A29', p1: '#2E2A29', p2: '#1A1817', tail: '#1A1817', eye: '#E8C33A', ear: '#7A5A5A', line: '#F1E7D8' },
  { name: 'Xiêm', base: '#F3E6D3', p1: '#6B4A3A', p2: '#4A3328', tail: '#4A3328', eye: '#6FA8DC', ear: '#C9A08F', line: '#3A2A22' },
  { name: 'Mèo xám', base: '#B2B6BC', p1: '#8A8F96', p2: '#6E737A', tail: '#6E737A', eye: '#E3B341', ear: '#E7B3B8', line: '#2E3136' },
  { name: 'Bò sữa', base: '#FAFAF7', p1: '#1C1A19', p2: '#1C1A19', tail: '#1C1A19', eye: '#9BC25A', ear: '#F3B7B4', line: '#2B2523' },
  { name: 'Trắng tinh', base: '#FBFBF8', p1: '#F1E9DC', p2: '#EDE3D3', tail: '#EDE3D3', eye: '#7FB7E6', ear: '#F3B7B4', line: '#2B2523' },
  { name: 'Kem bơ', base: '#F6E3B8', p1: '#E9C98A', p2: '#D8B06A', tail: '#D8B06A', eye: '#C77D3A', ear: '#F0B5A8', line: '#4A3520' },
  { name: 'Anh lông ngắn', base: '#8F9BA8', p1: '#7E8A97', p2: '#6C7783', tail: '#7E8A97', eye: '#E59A33', ear: '#D9A6AA', line: '#2E3136' },
  { name: 'Mướp bạc', base: '#D3D6DA', p1: '#4C5157', p2: '#3A3E43', tail: '#4C5157', eye: '#8DB255', ear: '#E7B3B8', line: '#2E3136', hoa: 'soc' },
  { name: 'Vàng đốm nâu', base: '#E6B66A', p1: '#6B4426', p2: '#4E301A', tail: '#6B4426', eye: '#9CBF4E', ear: '#F0B5A8', line: '#3A2616', hoa: 'dom' }
];
// cún: dbase lông nền, dshade bụng và mõm, dfur nét lông, dnose mũi, dmark màu hoa văn, deye mắt, dear trong tai
window.MEO_DOG_PRESETS = [
  { name: 'Samoyed trắng', dbase: '#FCFBFA', dshade: '#DCE2E7', dfur: '#BFC7CE', dnose: '#2B2523', dmark: '#C9D0D6', deye: '#221E1D', dear: '#F3B7B4', hoa: '' },
  { name: 'Shiba cam', dbase: '#E8964A', dshade: '#FFF1DE', dfur: '#C2702C', dnose: '#2B2523', dmark: '#FFF6EA', deye: '#221E1D', dear: '#F6C7A6', hoa: 'yem' },
  { name: 'Husky xám', dbase: '#F6F6F4', dshade: '#DCE2E7', dfur: '#9AA3AC', dnose: '#2B2523', dmark: '#6E7781', deye: '#5FA3DA', dear: '#E7B3B8', hoa: 'mat' },
  { name: 'Corgi vàng', dbase: '#EBA552', dshade: '#FFF3E2', dfur: '#C7843A', dnose: '#2B2523', dmark: '#FFF7EC', deye: '#221E1D', dear: '#F5C2A0', hoa: 'tat' },
  { name: 'Poodle nâu', dbase: '#A06E4C', dshade: '#C69C7C', dfur: '#7A4F33', dnose: '#2B2523', dmark: '#7A4F33', deye: '#221E1D', dear: '#C99282', hoa: '' },
  { name: 'Cún mực đen', dbase: '#302B2A', dshade: '#4C4543', dfur: '#1A1716', dnose: '#121010', dmark: '#F2EBE2', deye: '#5A3A26', dear: '#7A5A5A', hoa: 'yem' },
  { name: 'Golden', dbase: '#E2B06A', dshade: '#F7E4C2', dfur: '#B9853F', dnose: '#2B2523', dmark: '#F7E4C2', deye: '#3A2618', dear: '#E9B99A', hoa: '' },
  { name: 'Chó cỏ vàng', dbase: '#D9A55C', dshade: '#F3DDB4', dfur: '#A8742F', dnose: '#2B2523', dmark: '#F6E6C8', deye: '#2E2018', dear: '#E8B69A', hoa: 'yem' },
  { name: 'Chó đốm', dbase: '#FBFAF7', dshade: '#E8E6E1', dfur: '#C7C3BB', dnose: '#1C1A19', dmark: '#1C1A19', deye: '#3A2618', dear: '#E9C2C0', hoa: 'dom' }
];

window.MEO_KB_PRESETS = [
  { name: 'Kem cam', kbcase: '#2B2826', kcap: '#F4EEE2', kacc: '#E8862F' },
  { name: 'Đen trắng', kbcase: '#1D1D1F', kcap: '#FAFAFA', kacc: '#4A4A4F' },
  { name: 'Hồng sữa', kbcase: '#E9B7C3', kcap: '#FFF7F9', kacc: '#E07A95' },
  { name: 'Bạc hà', kbcase: '#2F4F4A', kcap: '#E8F5EF', kacc: '#5FBF9F' },
  { name: 'Xám xanh', kbcase: '#4F5862', kcap: '#E1E6EC', kacc: '#FFB347' },
  { name: 'Gỗ', kbcase: '#6B4A2E', kcap: '#F3E7D3', kacc: '#B5562B' }
];

window.MEO_DEFAULT = Object.assign(
  {}, window.MEO_CAT_PRESETS[0], window.MEO_DOG_PRESETS[0], window.MEO_KB_PRESETS[0], { mouse: '#F4EEE2', eye2: '', deye2: '' }
);
delete window.MEO_DEFAULT.name;
delete window.MEO_DEFAULT.hoa;

// độ sáng 0..1 của một màu #RRGGBB
window.meoLum = function (h) {
  const n = parseInt(String(h || '#fff').slice(1), 16);
  const f = v => { v /= 255; return v <= 0.04 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
  return 0.2126 * f(n >> 16 & 255) + 0.7152 * f(n >> 8 & 255) + 0.0722 * f(n & 255);
};

window.meoLoadColors = function () {
  try {
    const s = JSON.parse(localStorage.getItem('meo-colors') || 'null');
    return Object.assign({}, window.MEO_DEFAULT, s || {});
  } catch (e) { return Object.assign({}, window.MEO_DEFAULT); }
};

window.meoApplyColors = function (c, root) {
  const r = (root || document.documentElement).style;
  for (const k of ['base', 'p1', 'p2', 'tail', 'eye', 'ear', 'line', 'kbcase', 'kcap', 'kacc', 'mouse',
    'dbase', 'dshade', 'dfur', 'dnose', 'dmark', 'deye', 'dear']) {
    if (c[k]) r.setProperty('--' + k, c[k]);
  }
  // mắt hai màu: để trống là giống mắt kia
  r.setProperty('--eye2', c.eye2 || c.eye || '#C7A232');
  r.setProperty('--deye2', c.deye2 || c.deye || '#221E1D');
  // cún lông tối: nét vẽ và mắt nhắm sáng lên cho khỏi chìm
  const toi = window.meoLum(c.dbase || '#FCFBFA') < 0.12;
  r.setProperty('--dline', toi ? '#D9CFC4' : '#8A817C');
  r.setProperty('--dkhep', toi ? '#F1E7D8' : '#221E1D');
};

/* ---------- dáng, kiểu, tính nết ---------- */
// [khóa, nhỏ nhất, lớn nhất, bước] tính theo phần trăm
window.MEO_DANG = [['dau', 85, 125, 5], ['tai', 70, 140, 5], ['mat', 80, 135, 5], ['than', 85, 125, 5], ['duoi', 60, 150, 10], ['ma', 0, 150, 10], ['rau', 50, 150, 10]];
window.MEO_OPT = {
  hoa: ['', 'dom', 'soc', 'mat', 'tat', 'yem'],
  kTai: ['', 'cup', 'gap'],
  kDuoi: ['', 'thang', 'cut', 'cuon'],
  kMat: ['', 'dau', 'lap'],
  acc: ['auto', 'none', 'santa', 'glasses', 'scarf', 'bow', 'aodai', 'denlong'],
  tinh: ['', 'hieu', 'luoi', 'bam'],
  phim: ['75', '60', 'full']
};
window.MEO_BE_DEFAULT = {
  dau: 100, tai: 100, mat: 100, than: 100, duoi: 100, ma: 100, rau: 100,
  hoa: '', kTai: '', kDuoi: '', kMat: '',
  ten: '', chu: '', tinh: '', nhac: '', gio: 0,
  coc: false, dem: false, phim: '75', rgb: false
};
window.meoLoadBe = function () {
  try {
    const s = JSON.parse(localStorage.getItem('meo-be') || 'null');
    return Object.assign({}, window.MEO_BE_DEFAULT, s || {});
  } catch (e) { return Object.assign({}, window.MEO_BE_DEFAULT); }
};

/* ---------- mã bé: MEO-… cho mèo, CUN-… cho cún ----------
   Gói màu (mỗi màu 12 bit), dáng, kiểu, phụ kiện vào một dãy chữ. Không chứa tên bé, tên người. */
const B32 = '0123456789ABCDEFGHJKMNPQRSTVWXYZ';
const MAU_MEO = ['base', 'p1', 'p2', 'tail', 'eye', 'eye2', 'ear', 'line'];
const MAU_CUN = ['dbase', 'dshade', 'dfur', 'dnose', 'dmark', 'deye', 'deye2', 'dear'];
const KIEU = ['hoa', 'kTai', 'kDuoi', 'kMat', 'acc', 'tinh', 'phim'];
const bitsOf = n => Math.max(1, Math.ceil(Math.log2(n)));

window.meoEncode = function (pet, colors, be, acc) {
  const bits = [];
  const put = (v, n) => { for (let i = n - 1; i >= 0; i--) bits.push(v >> i & 1); };
  put(0, 2);   // phiên bản mã
  for (const k of pet === 'dog' ? MAU_CUN : MAU_MEO) {
    let h = colors[k] || (k === 'eye2' ? colors.eye : k === 'deye2' ? colors.deye : '#000000');
    const n = parseInt(String(h).slice(1), 16) || 0;
    put((n >> 20 & 15) << 8 | (n >> 12 & 15) << 4 | (n >> 4 & 15), 12);
  }
  for (const [k, lo, hi, st] of window.MEO_DANG) put(Math.round((Math.min(hi, Math.max(lo, be[k] ?? 100)) - lo) / st), 4);
  const val = { ...be, acc };
  for (const k of KIEU) { const a = window.MEO_OPT[k]; put(Math.max(0, a.indexOf(val[k] ?? a[0])), bitsOf(a.length)); }
  put(be.rgb ? 1 : 0, 1); put(be.coc ? 1 : 0, 1); put(be.dem ? 1 : 0, 1);
  while (bits.length % 5) bits.push(0);
  let s = '';
  for (let i = 0; i < bits.length; i += 5) s += B32[bits[i] << 4 | bits[i + 1] << 3 | bits[i + 2] << 2 | bits[i + 3] << 1 | bits[i + 4]];
  let sum = 0; for (const ch of s) sum = (sum * 7 + B32.indexOf(ch)) % 32;
  s += B32[sum];
  return (pet === 'dog' ? 'CUN' : 'MEO') + '-' + s.match(/.{1,5}/g).join('-');
};

// trả về null nếu mã sai (gõ nhầm, thiếu chữ)
window.meoDecode = function (code) {
  const m = String(code || '').toUpperCase().replace(/\s+/g, '').match(/^(MEO|CUN)-?([0-9A-Z-]+)$/);
  if (!m) return null;
  const pet = m[1] === 'CUN' ? 'dog' : 'cat';
  const s = m[2].replace(/-/g, '').replace(/[IL]/g, '1').replace(/O/g, '0');
  if ([...s].some(ch => B32.indexOf(ch) < 0) || s.length < 2) return null;
  const body = s.slice(0, -1);
  let sum = 0; for (const ch of body) sum = (sum * 7 + B32.indexOf(ch)) % 32;
  if (B32[sum] !== s.slice(-1)) return null;
  const bits = [];
  for (const ch of body) { const v = B32.indexOf(ch); for (let i = 4; i >= 0; i--) bits.push(v >> i & 1); }
  let p = 0;
  const get = n => { let v = 0; for (let i = 0; i < n; i++) v = v << 1 | (bits[p++] || 0); return v; };
  const need = 2 + 8 * 12 + window.MEO_DANG.length * 4 + KIEU.reduce((a, k) => a + bitsOf(window.MEO_OPT[k].length), 0) + 3;
  if (bits.length < need || get(2) !== 0) return null;
  const colors = {};
  for (const k of pet === 'dog' ? MAU_CUN : MAU_MEO) {
    const v = get(12), hx = d => d.toString(16).toUpperCase().repeat(2);
    colors[k] = '#' + hx(v >> 8 & 15) + hx(v >> 4 & 15) + hx(v & 15);
  }
  const be = Object.assign({}, window.MEO_BE_DEFAULT);
  for (const [k, lo, hi, st] of window.MEO_DANG) be[k] = Math.min(hi, lo + get(4) * st);
  let acc = 'auto';
  for (const k of KIEU) {
    const a = window.MEO_OPT[k], v = a[get(bitsOf(a.length))] ?? a[0];
    if (k === 'acc') acc = v; else be[k] = v;
  }
  be.rgb = !!get(1); be.coc = !!get(1); be.dem = !!get(1);
  return { pet, colors, be, acc };
};

/* ---------- lắc ngẫu nhiên: chỉ trong khoảng đẹp ---------- */
window.meoRandom = function (pet) {
  const r = (a, b) => a + Math.random() * (b - a), one = a => a[Math.random() * a.length | 0];
  const buoc = (lo, hi, st) => Math.round(r(lo, hi) / st) * st;
  const colors = {};
  if (pet === 'dog') {
    const p = one(window.MEO_DOG_PRESETS);
    for (const k of MAU_CUN) colors[k] = p[k] || '';
    colors.deye2 = Math.random() < 0.15 ? one(['#5FA3DA', '#8A5A3A', '#221E1D']) : '';
  } else {
    const p = one(window.MEO_CAT_PRESETS);
    for (const k of MAU_MEO) colors[k] = p[k] || '';
    colors.eye2 = Math.random() < 0.15 ? one(['#6FA8DC', '#E3B341', '#8DB255']) : '';
  }
  Object.assign(colors, one(window.MEO_KB_PRESETS)); delete colors.name;
  const it = (a, pKhac) => Math.random() < pKhac ? one(a.slice(1)) : a[0];
  const be = {
    dau: buoc(90, 115, 5), tai: buoc(85, 125, 5), mat: buoc(90, 125, 5), than: buoc(90, 115, 5),
    duoi: buoc(80, 130, 10), ma: buoc(30, 120, 10), rau: buoc(70, 130, 10),
    hoa: it(window.MEO_OPT.hoa, 0.45), kTai: it(window.MEO_OPT.kTai, 0.35), kDuoi: it(window.MEO_OPT.kDuoi, 0.35),
    kMat: it(window.MEO_OPT.kMat, 0.4), rgb: Math.random() < 0.3, dem: Math.random() < 0.4
  };
  return { colors, be, acc: one(window.MEO_OPT.acc.slice(1)) };
};
