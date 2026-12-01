// Bảng màu dùng chung cho cửa sổ mèo và cửa sổ chỉnh màu.
// line: màu nét mắt nhắm, râu; đổi sáng khi lông tối.
window.MEO_CAT_PRESETS = [
  { name: 'Tam thể', base: '#F8F6F2', p1: '#DF8B42', p2: '#1C1A19', tail: '#1C1A19', eye: '#C7A232', ear: '#F3B7B4', line: '#2B2523' },
  { name: 'Mướp cam', base: '#F4B26B', p1: '#D9782F', p2: '#C96A28', tail: '#D9782F', eye: '#8DB255', ear: '#F3B7B4', line: '#4A2E1A' },
  { name: 'Mèo mun', base: '#2E2A29', p1: '#2E2A29', p2: '#1A1817', tail: '#1A1817', eye: '#E8C33A', ear: '#7A5A5A', line: '#F1E7D8' },
  { name: 'Xiêm', base: '#F3E6D3', p1: '#6B4A3A', p2: '#4A3328', tail: '#4A3328', eye: '#6FA8DC', ear: '#C9A08F', line: '#3A2A22' },
  { name: 'Mèo xám', base: '#B2B6BC', p1: '#8A8F96', p2: '#6E737A', tail: '#6E737A', eye: '#E3B341', ear: '#E7B3B8', line: '#2E3136' },
  { name: 'Bò sữa', base: '#FAFAF7', p1: '#1C1A19', p2: '#1C1A19', tail: '#1C1A19', eye: '#9BC25A', ear: '#F3B7B4', line: '#2B2523' },
  { name: 'Trắng tinh', base: '#FBFBF8', p1: '#F1E9DC', p2: '#EDE3D3', tail: '#EDE3D3', eye: '#7FB7E6', ear: '#F3B7B4', line: '#2B2523' },
  { name: 'Kem bơ', base: '#F6E3B8', p1: '#E9C98A', p2: '#D8B06A', tail: '#D8B06A', eye: '#C77D3A', ear: '#F0B5A8', line: '#4A3520' }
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
  {}, window.MEO_CAT_PRESETS[0], window.MEO_KB_PRESETS[0], { mouse: '#F4EEE2' }
);
delete window.MEO_DEFAULT.name;

window.meoLoadColors = function () {
  try {
    const s = JSON.parse(localStorage.getItem('meo-colors') || 'null');
    return Object.assign({}, window.MEO_DEFAULT, s || {});
  } catch (e) { return Object.assign({}, window.MEO_DEFAULT); }
};

window.meoApplyColors = function (c, root) {
  const r = (root || document.documentElement).style;
  for (const k of ['base', 'p1', 'p2', 'tail', 'eye', 'ear', 'line', 'kbcase', 'kcap', 'kacc', 'mouse']) {
    if (c[k]) r.setProperty('--' + k, c[k]);
  }
};
