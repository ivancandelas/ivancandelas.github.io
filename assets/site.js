document.addEventListener('click', async e => {
  const root = document.documentElement;
  if (e.target.closest('[data-lang]')) {
    root.lang = root.lang === 'es' ? 'en' : 'es';
    try { localStorage.lang = root.lang; } catch {}
  }
  const copy = e.target.closest('[data-copy]');
  if (copy) {
    try {
      await navigator.clipboard.writeText(copy.parentElement.querySelector('code').textContent);
      copy.classList.add('done');
      setTimeout(() => copy.classList.remove('done'), 1500);
    } catch {}
  }
});
const q = document.getElementById('q');
if (q) q.addEventListener('input', () => {
  const plain = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
  let shown = 0;
  document.querySelectorAll('.list tbody tr').forEach(tr => {
    tr.hidden = !plain(tr.textContent).includes(plain(q.value.trim()));
    if (!tr.hidden) shown++;
  });
  document.getElementById('none').hidden = shown > 0;
});
