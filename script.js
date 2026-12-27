{
  const c = window.APHTAZIA || {};
  const t = document.documentElement.lang === 'en' ? {
    zone: c.zoneEn, question: 'Hello Aphtazia, I have a question: ',
    rayon: r => `Hello Aphtazia, I'd like some information about: ${r}.`,
    autre: "Hello Aphtazia, I'm looking for this product: ",
    suivi: "Hello Aphtazia, I'd like some advice and follow-up. My goal: ",
    bientot: 'Our contact details will be shown here very soon.'
  } : {
    zone: c.zone, question: "Bonjour Aphtazia, j'ai une question : ",
    rayon: r => `Bonjour Aphtazia, j'aimerais des informations sur : ${r}.`,
    autre: 'Bonjour Aphtazia, je cherche ce produit : ',
    suivi: "Bonjour Aphtazia, j'aimerais des conseils et un suivi. Mon objectif : ",
    bientot: 'Nos coordonnées seront affichées ici très bientôt.'
  };
  const $ = id => document.getElementById(id);
  $('an').textContent = new Date().getFullYear();

  // Liens WhatsApp : chaque bouton ouvre la discussion avec un message déjà écrit.
  // Sans numéro dans config.js, ils mènent simplement à la section contact.
  const numero = (c.whatsapp || '').replace(/\D/g, '');
  if (numero) {
    for (const a of document.querySelectorAll('[data-wa]')) {
      const quoi = a.dataset.wa;
      const texte = quoi === 'autre' ? t.autre : quoi === 'suivi' ? t.suivi : quoi ? t.rayon(quoi) : t.question;
      a.href = `https://wa.me/${numero}?text=${encodeURIComponent(texte)}`;
      a.target = '_blank';
      a.rel = 'noopener';
    }
  } else {
    $('wa').hidden = true;
    if (![c.telephone, c.email, c.facebook, c.instagram, c.tiktok].some(Boolean)) $('intro').textContent = t.bientot;
    else $('intro').hidden = true;
  }

  // Autres coordonnées : seules celles remplies dans config.js s'affichent.
  const lignes = [
    [c.facebook, 'Facebook', c.facebook],
    [c.instagram, 'Instagram', c.instagram],
    [c.tiktok, 'TikTok', c.tiktok],
    [c.telephone, c.telephone, 'tel:' + (c.telephone || '').replace(/[^\d+]/g, '')],
    [c.email, c.email, 'mailto:' + c.email],
    [t.zone, t.zone, '']
  ].filter(l => l[0]);
  for (const [, texte, lien] of lignes) {
    const li = document.createElement('li');
    const el = document.createElement(lien ? 'a' : 'span');
    el.textContent = texte;
    if (lien) el.href = lien;
    if (/^https?:/.test(lien)) { el.target = '_blank'; el.rel = 'noopener'; }
    li.append(el);
    $('coords').append(li);
  }
}
