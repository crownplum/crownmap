const $ = (id) => document.getElementById(id), find = $('find'), found = $('found');
$('theme').onclick = () => { const t = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'; document.documentElement.dataset.theme = t; try { localStorage.setItem('theme', t); } catch { /* private window */ } };
$('menu').onclick = () => { const on = document.body.classList.toggle('open'); $('menu').setAttribute('aria-expanded', on); };
for (const b of document.querySelectorAll('.copy')) b.onclick = async () => { const text = b.nextElementSibling.textContent; try { await navigator.clipboard.writeText(text); b.textContent = 'Copied'; } catch { getSelection().selectAllChildren(b.nextElementSibling); b.textContent = 'Press Copy'; } setTimeout(() => { b.textContent = 'Copy'; }, 1500); };
find.oninput = () => {
  const words = find.value.toLowerCase().split(/\s+/).filter(Boolean); found.replaceChildren(); found.hidden = !words.length;
  if (!words.length) return;
  const hits = window.SEARCH.map((s) => { const t = `${s.t} ${s.p}`.toLowerCase(), x = s.x.toLowerCase(); return { s, n: words.every((w) => t.includes(w) || x.includes(w)) ? words.reduce((n, w) => n + (s.t.toLowerCase().includes(w) ? 10 : t.includes(w) ? 4 : 1), 0) : 0 }; }).filter((h) => h.n).sort((a, b) => b.n - a.n).slice(0, 8);
  for (const { s } of hits) { const li = document.createElement('li'), a = document.createElement('a'), small = document.createElement('small'), at = Math.max(0, s.x.toLowerCase().indexOf(words[0]) - 30); a.href = s.u; a.textContent = s.t; small.textContent = `${s.p}: ${at ? '…' : ''}${s.x.slice(at, at + 90)}`; a.append(small); li.append(a); found.append(li); }
  if (!hits.length) { const li = document.createElement('li'); li.className = 'none'; li.textContent = 'Nothing found. Try one simpler word.'; found.append(li); }
};
find.onkeydown = (e) => { const links = [...found.querySelectorAll('a')]; if (e.key === 'Enter') links[0]?.click(); else if (e.key === 'ArrowDown') { e.preventDefault(); links[0]?.focus(); } else if (e.key === 'Escape') { find.value = ''; found.hidden = true; } };
found.onkeydown = (e) => { const links = [...found.querySelectorAll('a')], i = links.indexOf(document.activeElement); if (e.key === 'ArrowDown') { e.preventDefault(); links[i + 1]?.focus(); } else if (e.key === 'ArrowUp') { e.preventDefault(); (links[i - 1] ?? find).focus(); } else if (e.key === 'Escape') { found.hidden = true; find.focus(); } };
document.addEventListener('click', (e) => { if (!e.target.closest('.find')) found.hidden = true; });
found.addEventListener('click', () => { found.hidden = true; });
