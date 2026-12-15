// Dịch trang sang tiếng Anh: dùng cho Xưởng của bé (app chèn window.MEO_EN khi chọn English) và trang tải (xem chu-en.js).
// Trang vẫn viết tiếng Việt như cũ; tệp này thay chữ lúc hiện ra, kể cả chữ do script vẽ lại sau.
// Khóa trong bảng: câu tiếng Việt, khoảng trắng gộp làm một; `{}` là chỗ chữ thay đổi.
(function () {
  const EN = window.MEO_EN;
  if (!EN) return;
  document.documentElement.lang = 'en';
  const mau = Object.keys(EN).filter(k => k.includes('{}')).map(k => [k.split('{}'), EN[k]]);
  function dich(s) {
    if (Object.prototype.hasOwnProperty.call(EN, s)) return EN[s];
    for (const [doan, v] of mau) {
      const dau = doan[0], cuoi = doan[doan.length - 1];
      if (s.length < dau.length + cuoi.length || !s.startsWith(dau) || !s.endsWith(cuoi)) continue;
      let con = s.slice(dau.length, s.length - cuoi.length);
      const chen = [];
      let ok = true;
      for (const d of doan.slice(1, -1)) {
        const i = con.indexOf(d);
        if (!d || i < 0) { ok = false; break; }
        chen.push(con.slice(0, i)); con = con.slice(i + d.length);
      }
      if (!ok) continue;
      chen.push(con);
      let i = 0;
      return v.replace(/\{\}/g, () => { const c = chen[i++] || ''; return dich(c) ?? c; });
    }
    return null;
  }
  window.MEO_T = s => dich(s) ?? s;
  const gon = s => s.replace(/\s+/g, ' ').trim();
  function chu(n) {
    const s = n.nodeValue, g = gon(s);
    if (!g) return;
    const d = dich(g);
    if (d != null && d !== g) n.nodeValue = (/^\s/.test(s) ? ' ' : '') + d + (/\s$/.test(s) ? ' ' : '');
  }
  const THUOC = ['title', 'placeholder', 'aria-label', 'alt'];
  function the(el) {
    for (const a of THUOC) {
      const v = el.getAttribute && el.getAttribute(a);
      if (v) { const d = dich(gon(v)); if (d != null && d !== v) el.setAttribute(a, d); }
    }
  }
  function quet(goc) {
    if (goc.nodeType === 3) return chu(goc);
    if (goc.nodeType !== 1) return;
    if (goc.tagName === 'SCRIPT' || goc.tagName === 'STYLE') return;
    the(goc);
    const w = document.createTreeWalker(goc, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT);
    for (let n = w.nextNode(); n; n = w.nextNode()) {
      if (n.nodeType === 3) { if (!n.parentNode || n.parentNode.tagName !== 'SCRIPT') chu(n); } else the(n);
    }
  }
  const coi = new MutationObserver(ds => {
    for (const d of ds) {
      if (d.type === 'characterData') chu(d.target);
      else if (d.type === 'attributes') the(d.target);
      else d.addedNodes.forEach(quet);
    }
  });
  const bat = () => {
    quet(document.documentElement);
    coi.observe(document.documentElement, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: THUOC });
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bat); else bat();
  const hoi = window.confirm.bind(window), bao = window.alert.bind(window);
  window.confirm = m => hoi(window.MEO_T(String(m)));
  window.alert = m => bao(window.MEO_T(String(m)));
})();
