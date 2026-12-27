/* Sélecteur de style : change la feuille active, garde le choix et la section affichée. */
{
  const teintes = { pop: '#6fd394', affiche: '#ffffff', jardin: '#0c2a1e' };
  const feuilles = [...document.querySelectorAll('link[data-style]')];
  const actif = feuilles.find(l => l.media !== 'not all').dataset.style;
  const teinte = s => { document.querySelector('meta[name=theme-color]').content = teintes[s]; };
  teinte(actif);
  for (const r of document.querySelectorAll('.choix input')) {
    r.checked = r.value === actif;
    r.addEventListener('change', () => {
      const vue = [...document.querySelectorAll('main > section')].filter(x => x.getBoundingClientRect().top < innerHeight / 2).pop();
      for (const l of feuilles) l.media = l.dataset.style === r.value ? 'all' : 'not all';
      teinte(r.value);
      try { localStorage.setItem('style', r.value); } catch {}
      const u = new URL(location); u.searchParams.set('style', r.value); history.replaceState(null, '', u);
      if (vue && vue.id !== 'accueil') vue.scrollIntoView({ behavior: 'instant' });
      else scrollTo({ top: 0, behavior: 'instant' });
    });
  }
}
