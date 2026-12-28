import './finder.css';
import { find, makeIndex, readView, streetTitle, writeView } from './search.js';

const $ = id => document.getElementById(id);
const FIRST = ['Lê Lợi', 'Trần Hưng Đạo', 'Quang Trung', 'Thùy Vân', 'Trương Công Định', 'Ba Cu', 'Lê Hồng Phong', 'Hạ Long'];      // before anything is typed

// The panel "Tìm phố, chỗ quen". come(entry): put the rider there, false if there is no room; here(): what is seen now. Names are fetched when it first opens.
export function makeFinder({ roads, known, come, here, opened, closed }) {
  const dialog = $('finder'), text = $('findText'), list = $('found'), note = $('findNote'), said = $('sendNote').textContent;
  let index = null, asked = null, shown = [], at = 0;

  const get = async f => { const r = await fetch(`${import.meta.env.BASE_URL}data/${f}`); if (!r.ok) throw new Error(`${f}: ${r.status}`); return r.json(); };
  function load() {
    asked ??= Promise.all([get('p/streets.json'), get('search.json').catch(e => { console.warn('Place names:', e); return null; })])      // streets alone are still of use
      .then(([names, places]) => { index = makeIndex(names, roads, places, known); }).catch(e => { console.warn('Street names:', e); asked = null; note.textContent = 'Chưa tải được tên phố. Hãy gõ lại để thử lần nữa.'; }).then(() => { if (index) fill(); });
  }
  function fill() {
    if (!index) { list.replaceChildren(); note.textContent = 'Đang tải tên phố…'; return load(); }
    const typed = text.value.trim();
    shown = typed ? find(index, typed) : FIRST.map(n => index.find(e => e.kind === 'street' && e.name === n)).filter(Boolean);
    note.textContent = typed && !shown.length ? 'Chưa tìm thấy. Thử gõ ít chữ hơn, có dấu hay không dấu đều được.' : typed ? '' : 'Phố lớn';
    list.replaceChildren(...shown.map((e, i) => {
      const li = document.createElement('li'), b = document.createElement('b'), s = document.createElement('span');
      li.id = `found${i}`; li.setAttribute('role', 'option'); b.textContent = e.name; s.textContent = e.note; li.append(b, s); li.onclick = () => choose(i); return li;
    }));
    list.scrollTop = 0; mark(0);
  }
  function mark(i) {
    list.children[at]?.setAttribute('aria-selected', false); at = i; const li = list.children[i];
    if (li) { li.setAttribute('aria-selected', true); li.scrollIntoView({ block: 'nearest' }); text.setAttribute('aria-activedescendant', li.id); } else text.removeAttribute('aria-activedescendant');
  }
  function choose(i) {
    const e = shown[i]; if (!e) return;
    dialog.close();                                        // first, so that the scooter is free to go
    if (!come(e)) { show(); note.textContent = `Chưa có chỗ dừng xe gần ${e.name}.`; }
  }
  function show() { if (dialog.open) return; opened(); $('sendNote').textContent = said; $('sendLink').hidden = true; dialog.showModal(); fit(); text.focus(); text.select(); fill(); }

  text.oninput = fill;
  dialog.onkeydown = e => {
    e.stopPropagation();                                   // letters are for the name, not for the scooter or the map
    if (e.isComposing || e.keyCode === 229 || e.target !== text) return;
    const n = shown.length, to = { ArrowDown: (at + 1) % n, ArrowUp: (at + n - 1) % n }[e.key];
    if (e.key === 'Enter') { e.preventDefault(); choose(at); } else if (n && to !== undefined) { e.preventDefault(); mark(to); }
  };
  dialog.onclick = e => { if (e.target === dialog) dialog.close(); };      // beside the panel
  dialog.onclose = () => { if (dialog.open) return; text.blur(); closed(); };      // the event comes late: it may be open again
  $('closeFinder').onclick = () => dialog.close();
  $('find').onclick = e => { e.currentTarget.blur(); show(); };
  // The keyboard of a phone lies over the page: the panel keeps to what is left above it.
  const seen = window.visualViewport, fit = () => { if (dialog.open) { dialog.style.setProperty('--room', `${Math.round(seen?.height ?? innerHeight)}px`); dialog.style.setProperty('--top', `${Math.round(seen?.offsetTop ?? 0)}px`); } };
  seen?.addEventListener('resize', fit); seen?.addEventListener('scroll', fit);

  // The nearest named street, for the words that go with the link
  function streetAt([x, z]) {
    let best = 40, name = null;
    for (const e of index ?? []) if (e.ids) for (const id of e.ids) { const p = roads[id][2]; for (let i = 2; i < p.length; i += 2) { const ex = p[i] - p[i - 2], ez = p[i + 1] - p[i - 1], t = Math.max(0, Math.min(1, ((x - p[i - 2]) * ex + (z - p[i - 1]) * ez) / (ex * ex + ez * ez || 1))), d = Math.hypot(p[i - 2] + ex * t - x, p[i - 1] + ez * t - z); if (d < best) { best = d; name = e.name; } } }
    return name && streetTitle(name);
  }
  async function send() {
    const { at, view, hour, grid } = here(), cho = writeView(view), tell = t => { $('sendNote').textContent = t; };
    if (!readView(cho, grid)) return tell('Chỗ này ở ngoài thành phố. Hãy lại gần rồi gửi.');
    const url = `${location.origin}${location.pathname}?cho=${cho}&time=${Math.round(hour * 10) / 10}`, street = view.kind !== 'bay' && streetAt(at);
    if (navigator.share) try { return await navigator.share({ title: 'Bản đồ 3D Vũng Tàu', text: street ? `${street}, Bản đồ 3D Vũng Tàu` : 'Bản đồ 3D Vũng Tàu', url }); } catch (e) { if (e.name === 'AbortError') return; }
    try { await navigator.clipboard.writeText(url); tell('Đã chép liên kết. Dán vào tin nhắn để gửi.'); }
    catch { const l = $('sendLink'); l.value = url; l.hidden = false; l.focus(); l.select(); tell('Hãy chép liên kết này rồi gửi:'); }
  }
  $('send').onclick = send;
  return { show, get open() { return dialog.open; } };
}
