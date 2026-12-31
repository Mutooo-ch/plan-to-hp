// メンバーのリンクページ（plan-to.com/姓-名）共通の表示。中身は各ページの profile を直す
{
const P = JSON.parse(document.getElementById('profile').textContent);
const $ = id => document.getElementById(id);
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
for (const [k, v] of Object.entries(P.theme || {})) document.documentElement.style.setProperty('--' + k, v);

const svg = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const ICON = {
  web: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 3 2.5 15 0 18M12 3c-2.5 3-2.5 15 0 18"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
  tel: '<path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z"/>',
  x: '<path d="M4 4l16 16M20 4 4 20"/>',
  line: '<path d="M12 4c-5 0-9 3.1-9 7 0 3.4 3 6.2 7.2 6.9L9.5 21l4-3.1c4.3-.5 7.5-3.4 7.5-6.9 0-3.9-4-7-9-7z"/>',
  linkedin: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7"/>',
  facebook: '<path d="M15 3h-2a4 4 0 0 0-4 4v3H7v4h2v7h4v-7h3l1-4h-4V7a1 1 0 0 1 1-1h2z"/>',
  instagram: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5v.01"/>',
  twitch: '<path d="M5 3h15v11l-4 4h-4l-3 3v-3H5z"/><path d="M11 8v4M15.5 8v4"/>',
  tiktok: '<path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5"/><path d="M14 3c.3 2.8 2.2 4.7 5 5"/>',
  youtube: '<rect x="2.5" y="5.5" width="19" height="13" rx="4"/><path d="m10.3 9.2 4.7 2.8-4.7 2.8z"/>',
  media: '<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',
  note: '<path d="M5 3h10l4 4v14H5z"/><path d="M9 11h6M9 15h6"/>',
  other: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>'
};
const copy = v => `<button class="cp" type="button" data-copy="${esc(v)}">コピー</button>`;

const item = L => {
  const ic = L.icon === 'mark' && P.mark ? `<span class="ic pic"><img src="${esc(P.mark)}" alt=""></span>` : `<span class="ic">${svg(ICON[L.icon] || ICON.other)}</span>`;
  const direct = L.tel ? ['tel:' + L.tel.replace(/[^\d+]/g, ''), L.tel] : L.email ? ['mailto:' + L.email, L.email] : null;
  if (direct) return `<div class="lk wrap">${ic}<span class="tx"><b>${esc(L.label)}</b><small><a href="${esc(direct[0])}">${esc(direct[1])}</a></small></span>${copy(direct[1])}${L.note ? `<p class="nt">${esc(L.note)}</p>` : ''}</div>`;
  if (!L.url) return '';
  return `<a class="lk" href="${esc(L.url)}" target="_blank" rel="noopener">${ic}<span class="tx"><b>${esc(L.label)}</b>${L.sub ? `<small>${esc(L.sub)}</small>` : ''}</span></a>`;
};
const career = c => `<li${c.now ? ' class="now"' : ''}><span>${esc(c.when)}</span><b>${esc(c.what)}</b>${c.text ? `<p>${esc(c.text)}</p>` : ''}</li>`;

// logo（会社ロゴ）と mark（2つの輪）は、profile に画像の場所を書いたページだけに出る
$('org').innerHTML = `<a href="${esc(P.company.url)}">${P.logo ? `<img src="${esc(P.logo)}" alt="${esc(P.company.name)}">` : esc(P.company.name)}</a>`;
$('org').classList.toggle('logo', !!P.logo);
if (P.mark) document.querySelector('.deco').outerHTML = `<img class="mark" src="${esc(P.mark)}" alt="">`;
for (const k of ['name', 'kana', 'role', 'bio']) $(k).textContent = P[k] || '';
$('avatar').innerHTML = P.avatar ? `<img src="${esc(P.avatar)}" alt="${esc(P.name)}">` : esc(P.initial);
$('groups').innerHTML = P.groups.map(g => {
  const body = g.career ? `<ol class="tl">${g.career.map(career).join('')}</ol>` : (g.links || []).map(item).join('');
  return body && `<section class="group"><h2>${esc(g.title)}</h2>${g.career ? body : `<div class="links">${body}</div>`}</section>`;
}).join('');
$('foot').innerHTML = `<div class="pu"><b>${esc(P.publicUrl.replace(/^https?:\/\//, ''))}</b>${copy(P.publicUrl)}</div><span class="c">© ${esc(P.company.name)}</span>`;

document.addEventListener('click', async e => {
  const b = e.target.closest('[data-copy]');
  if (!b) return;
  try { await navigator.clipboard.writeText(b.dataset.copy); b.textContent = 'コピーしました'; }
  catch { b.textContent = '選択してコピー'; }
  setTimeout(() => b.textContent = 'コピー', 1800);
});
}
