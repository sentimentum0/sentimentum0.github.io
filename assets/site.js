{
  const btn = document.querySelector('.lang');
  if (btn) btn.addEventListener('click', () => {
    const next = document.documentElement.dataset.lang === 'ja' ? 'en' : 'ja';
    document.documentElement.dataset.lang = next;
    document.documentElement.lang = next;
    try { localStorage.setItem('lang', next); } catch (e) {}
  });
}
