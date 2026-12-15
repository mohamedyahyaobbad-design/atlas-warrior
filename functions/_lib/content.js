// Contenu modifiable du site : schéma (pour le back-office), valeurs par défaut et rendu HTML.

export const ICONS = {
  course: 'M13 4a2 2 0 1 0 0.01 0M7 21l3-6 3 2v4M10 15l1-5 4 2 3-1M6 12l3-3h3',
  obstacle: 'M3 20h18M6 20V9h12v11M6 13h12M9 5l3-2 3 2',
  suspension: 'M3 4h18M8 4v4M16 4v4M8 8a4 4 0 0 0 8 0M12 12v5M9 21l3-4 3 4',
  escalade: 'M4 21l7-17 9 17M9 14h2M12 10h2M10 18h3',
  force: 'M2 12h3M19 12h3M5 8v8M8 6v12M16 6v12M19 8v8M8 12h8',
  endurance: 'M12 8v5l3 2M9 2h6M12 2v3M12 22a8 8 0 1 0 0.01 0',
  mixte: 'M8 7a3 3 0 1 0 0.01 0M16 7a3 3 0 1 0 0.01 0M3 21v-3a5 5 0 0 1 10 0v3M11 21v-3a5 5 0 0 1 10 0v3',
};
const NIVEAUX = [['officiel', 'Partenaire officiel'], ['gold', 'Gold'], ['silver', 'Silver'], ['bronze', 'Bronze']];

export const SCHEMA = [
  { id: 'general', title: 'Réglages généraux', fields: [
    { key: 'inscriptions_ouvertes', label: 'Inscriptions ouvertes', type: 'bool' },
    { key: 'inscriptions_fermees_message', label: 'Message affiché quand les inscriptions sont fermées', type: 'textarea' },
    { key: 'seo_titre', label: 'Titre Google (onglet du navigateur)', type: 'text' },
    { key: 'seo_description', label: 'Description Google', type: 'textarea' },
    { key: 'contact_email', label: 'E-mail de contact', type: 'text' },
    { key: 'instagram', label: 'Lien Instagram', type: 'url' },
    { key: 'tiktok', label: 'Lien TikTok', type: 'url' },
    { key: 'facebook', label: 'Lien Facebook', type: 'url' },
    { key: 'footer_slogan', label: 'Slogan du pied de page', type: 'text' },
  ] },
  { id: 'hero', title: 'Accueil (haut de page)', fields: [
    { key: 'hero_badge1', label: 'Badge vert', type: 'text' },
    { key: 'hero_badge2', label: 'Badge blanc', type: 'text' },
    { key: 'hero_titre1', label: 'Titre – ligne blanche', type: 'text' },
    { key: 'hero_titre2', label: 'Titre – ligne rouge', type: 'text' },
    { key: 'hero_texte', label: 'Texte de présentation', type: 'textarea' },
    { key: 'hero_dates', label: 'Dates', type: 'text' },
    { key: 'hero_dates_note', label: 'Précision sur les dates (ex. : à confirmer)', type: 'text' },
    { key: 'hero_lieu', label: 'Lieu', type: 'text' },
    { key: 'hero_bouton1', label: 'Bouton rouge', type: 'text' },
    { key: 'hero_bouton2', label: 'Bouton blanc', type: 'text' },
    { key: 'hero_fond', label: 'Image de fond (photo ou visuel)', type: 'image' },
  ] },
  { id: 'galerie', title: 'Galerie de visuels', fields: [
    { key: 'galerie_titre', label: 'Titre de la section', type: 'text' },
    { key: 'galerie_texte', label: 'Texte sous le titre', type: 'text' },
    { key: 'galerie', label: 'Images', type: 'list', item: [
      { key: 'image', label: 'Image', type: 'image' },
      { key: 'legende', label: 'Description (pour Google et l\'accessibilité)', type: 'text' },
    ] },
  ] },
  { id: 'stats', title: 'Chiffres clés (bande rouge)', fields: [
    { key: 'stats', label: 'Chiffres', type: 'list', item: [
      { key: 'valeur', label: 'Valeur', type: 'text' },
      { key: 'label', label: 'Texte', type: 'text' },
    ] },
  ] },
  { id: 'concept', title: 'Le concept', fields: [
    { key: 'concept_titre', label: 'Titre de la section', type: 'text' },
    { key: 'concept', label: 'Cartes', type: 'list', item: [
      { key: 'titre', label: 'Titre', type: 'text' },
      { key: 'texte', label: 'Texte', type: 'textarea' },
    ] },
  ] },
  { id: 'epreuves', title: 'Les épreuves', fields: [
    { key: 'epreuves_titre', label: 'Titre de la section', type: 'text' },
    { key: 'epreuves', label: 'Épreuves', type: 'list', item: [
      { key: 'nom', label: 'Nom', type: 'text' },
      { key: 'icone', label: 'Pictogramme', type: 'select', options: Object.keys(ICONS).map((k) => [k, k]) },
    ] },
  ] },
  { id: 'programme', title: 'Programme', fields: [
    { key: 'programme_titre', label: 'Titre de la section', type: 'text' },
    { key: 'programme', label: 'Jours', type: 'list', item: [
      { key: 'onglet', label: 'Onglet (ex. : Ven. 15 oct.)', type: 'text' },
      { key: 'titre', label: 'Titre du jour', type: 'text' },
      { key: 'activites', label: 'Activités : une par ligne, sous la forme « heure | activité »', type: 'textarea' },
    ] },
    { key: 'programme_note', label: 'Note sous le programme', type: 'text' },
  ] },
  { id: 'formules', title: 'Formules et prix', fields: [
    { key: 'formules_titre', label: 'Titre de la section', type: 'text' },
    { key: 'formule_solo_nom', label: 'Solo – nom', type: 'text' },
    { key: 'formule_solo_prix', label: 'Solo – prix', type: 'text' },
    { key: 'formule_solo_texte', label: 'Solo – description', type: 'textarea' },
    { key: 'formule_solo_bouton', label: 'Solo – bouton', type: 'text' },
    { key: 'formule_equipe_badge', label: 'Équipe – badge vert', type: 'text' },
    { key: 'formule_equipe_nom', label: 'Équipe – nom', type: 'text' },
    { key: 'formule_equipe_prix', label: 'Équipe – prix', type: 'text' },
    { key: 'formule_equipe_texte', label: 'Équipe – description', type: 'textarea' },
    { key: 'formule_equipe_bouton', label: 'Équipe – bouton', type: 'text' },
    { key: 'formule_spectateur_nom', label: 'Spectateur – nom', type: 'text' },
    { key: 'formule_spectateur_prix', label: 'Spectateur – prix', type: 'text' },
    { key: 'formule_spectateur_texte', label: 'Spectateur – description', type: 'textarea' },
    { key: 'formule_spectateur_bouton', label: 'Spectateur – bouton', type: 'text' },
  ] },
  { id: 'acces', title: 'Accès', fields: [
    { key: 'acces_titre', label: 'Titre de la section', type: 'text' },
    { key: 'acces_lieu', label: 'Lieu', type: 'text' },
    { key: 'acces_texte', label: 'Texte', type: 'textarea' },
    { key: 'acces_lien_maps', label: 'Lien Google Maps', type: 'url' },
    { key: 'acces_plan', label: 'Plan du site (image)', type: 'image' },
  ] },
  { id: 'sponsors', title: 'Sponsors', fields: [
    { key: 'sponsors_titre', label: 'Titre de la section', type: 'text' },
    { key: 'sponsors', label: 'Sponsors', type: 'list', item: [
      { key: 'niveau', label: 'Niveau', type: 'select', options: NIVEAUX },
      { key: 'nom', label: 'Nom', type: 'text' },
      { key: 'logo', label: 'Logo', type: 'image' },
      { key: 'lien', label: 'Site web', type: 'url' },
    ] },
    { key: 'sponsors_texte', label: 'Texte d\'appel aux sponsors', type: 'text' },
    { key: 'sponsors_bouton', label: 'Bouton', type: 'text' },
  ] },
];

export const DEFAULTS = {
  inscriptions_ouvertes: true,
  inscriptions_fermees_message: 'Les inscriptions ne sont pas encore ouvertes. Reviens bientôt ou suis-nous sur Instagram pour être averti(e) !',
  seo_titre: "Atlas Warrior – Course d'obstacles urbaine à Casablanca | 15-18 octobre 2027",
  seo_description: "Atlas Warrior, la course d'obstacles urbaine de Casablanca : 4 jours à la Place Nevada du 15 au 18 octobre 2027. Compétition hommes et femmes, Warrior Open, Kids Warrior, challenge entreprises et village ouvert à tous.",
  contact_email: '',
  instagram: 'https://www.instagram.com/atlas.warrior1/',
  tiktok: 'https://www.tiktok.com/@atlaswarrior_',
  facebook: 'https://www.facebook.com/share/1HLWjVCTfm/',
  footer_slogan: 'No limits. No excuses. Just warriors.',
  hero_badge1: 'Édition 2027 · 4 jours',
  hero_badge2: 'Obstacle race · Casablanca',
  hero_titre1: 'No limits. No excuses.',
  hero_titre2: 'Just warriors.',
  hero_texte: "Atlas Warrior est une course d'obstacles urbaine en plein centre de Casablanca. Athlètes confirmés, amateurs, jeunes, familles et entreprises : faut-il être un athlète pour être un warrior ?",
  hero_dates: '15 – 18 octobre 2027',
  hero_dates_note: '',
  hero_lieu: 'Place Nevada, Casablanca',
  hero_bouton1: "Je m'inscris",
  hero_bouton2: 'Inscrire mon équipe',
  hero_fond: '/assets/img/visuels/hero-mur-nuit.jpg',
  galerie_titre: "L'ambiance Atlas Warrior",
  galerie_texte: "Murs, cordes, poutres et haies en plein cœur de Casablanca : un avant-goût de ce qui t'attend. Visuels d'illustration.",
  galerie: [
    { image: '/assets/img/visuels/parcours-place.jpg', legende: "Des warriors franchissent un mur incliné et un filet de cordes devant le public, au centre de Casablanca" },
    { image: '/assets/img/visuels/corde-scene.jpg', legende: 'Un athlète grimpe à la corde devant la scène du village' },
    { image: '/assets/img/visuels/haies-casa.jpg', legende: 'Un athlète saute une haie en bois sur le parcours' },
    { image: '/assets/img/visuels/mur-nuit.jpg', legende: "Les warriors s'entraident pour franchir le mur incurvé en soirée" },
    { image: '/assets/img/visuels/poutres-equilibre.jpg', legende: "Une athlète et un athlète sur les poutres d'équilibre" },
    { image: '/assets/img/visuels/corde-nuit.jpg', legende: 'Une athlète monte à la corde sous les projecteurs' },
    { image: '/assets/img/visuels/mur-gros-plan.jpg', legende: 'Un athlète concentré passe au-dessus d\'un mur en bois' },
  ],
  stats: [
    { valeur: '4 jours', label: "d'animation au centre-ville" },
    { valeur: '8 obstacles', label: 'sur un parcours de 70 m' },
    { valeur: '2\u00a0500\u00a0–\u00a03\u00a0000', label: 'entrées visées' },
    { valeur: '≈ 50', label: 'athlètes en compétition' },
  ],
  concept_titre: 'Pour tous les warriors',
  concept: [
    { titre: 'La compétition', texte: 'Séries qualificatives chronométrées, demi-finales puis finales hommes et femmes.' },
    { titre: 'Warrior Open', texte: 'Le grand public tente à son tour le parcours : pas besoin d\'être un athlète pour être un warrior.' },
    { titre: 'Kids Warrior', texte: 'Une course pensée pour les enfants, toute la journée du samedi au village.' },
    { titre: 'Challenge entreprises', texte: 'Les équipes d\'entreprise s\'affrontent en relais le dimanche après les finales.' },
  ],
  epreuves_titre: 'Les épreuves',
  epreuves: [
    { nom: 'Course', icone: 'course' }, { nom: 'Obstacle', icone: 'obstacle' }, { nom: 'Suspension', icone: 'suspension' },
    { nom: 'Escalade', icone: 'escalade' }, { nom: 'Force', icone: 'force' }, { nom: 'Endurance', icone: 'endurance' },
    { nom: 'Mixte', icone: 'mixte' },
  ],
  programme_titre: 'Programme des quatre jours',
  programme: [
    { onglet: 'Ven. 15 oct.', titre: 'Jour 1 · Ouverture', activites: "14h – 18h | Accréditations et retrait des dossards\n18h | Cérémonie d'ouverture\n19h – 22h | Village ouvert, démonstrations d'athlètes" },
    { onglet: 'Sam. 16 oct.', titre: 'Jour 2 · Qualifications & Warrior Open', activites: '9h – 12h | Séries qualificatives chronométrées\n14h – 18h | Warrior Open : le public tente le parcours\nToute la journée | Kids Warrior et animations du village' },
    { onglet: 'Dim. 17 oct.', titre: 'Jour 3 · Les finales', activites: '10h – 12h | Demi-finales\n15h – 17h | Finales hommes et femmes\n17h – 18h | Challenge entreprises en relais' },
    { onglet: 'Lun. 18 oct.', titre: 'Jour 4 · Trophées & soirée', activites: '18h30 | Remise des trophées\n20h – 23h30 | Soirée artistique de clôture, sur invitation' },
  ],
  programme_note: "Programme indicatif, susceptible d'évoluer.",
  formules_titre: 'Choisis ta formule',
  formule_solo_nom: 'Solo',
  formule_solo_prix: '[PRIX] DH',
  formule_solo_texte: 'Ta place sur la course. Dossard, t-shirt participant et médaille finisher.',
  formule_solo_bouton: "S'inscrire",
  formule_equipe_badge: 'Le plus choisi',
  formule_equipe_nom: 'Équipe',
  formule_equipe_prix: '[PRIX] DH',
  formule_equipe_texte: 'Viens avec tes amis, ton club ou tes collègues et relevez le défi ensemble.',
  formule_equipe_bouton: 'Inscrire mon équipe',
  formule_spectateur_nom: 'Spectateur',
  formule_spectateur_prix: '[PRIX] DH',
  formule_spectateur_texte: 'Viens encourager les Warriors le jour de la course et profite de la soirée artistique.',
  formule_spectateur_bouton: 'Prendre mon pass',
  acces_titre: 'Accès',
  acces_lieu: 'Place Nevada (place Rachidi), boulevard Rachidi, centre-ville de Casablanca',
  acces_texte: "À deux pas du parc de la Ligue arabe. Parking souterrain de 750 places sur la place. Entrées séparées pour le public et les athlètes.",
  acces_lien_maps: 'https://www.google.com/maps/search/?api=1&query=Place+Nevada+Boulevard+Rachidi+Casablanca',
  acces_plan: '',
  sponsors_titre: 'Ils nous soutiennent',
  sponsors: [],
  sponsors_texte: 'Associez votre marque à Atlas Warrior : partenaire officiel, Gold, Silver ou Bronze.',
  sponsors_bouton: 'Devenir sponsor',
};

// ---------- Lecture / validation ----------

export async function loadContent(env) {
  try {
    const row = await env.DB.prepare('SELECT data FROM site_content WHERE id = 1').first();
    if (row) return { ...DEFAULTS, ...JSON.parse(row.data) };
  } catch (e) { /* base indisponible : valeurs par défaut */ }
  return { ...DEFAULTS };
}

export function safeUrl(u, allowEmpty = true) {
  const s = String(u ?? '').trim();
  if (!s) return allowEmpty ? '' : '#';
  if (/^https?:\/\//i.test(s) || /^mailto:/i.test(s) || /^\/(?!\/)/.test(s) || s.startsWith('#')) return s;
  return '';
}

function cleanField(field, value) {
  switch (field.type) {
    case 'bool': return value === true || value === 'true' || value === 'on';
    case 'url': return safeUrl(value).slice(0, 500);
    case 'image': { const s = String(value ?? '').trim(); return /^\/(media|assets)\/[\w./-]+$/.test(s) ? s : ''; }
    case 'select': return field.options.some(([v]) => v === value) ? value : field.options[0][0];
    case 'textarea': return String(value ?? '').slice(0, 3000);
    case 'list': return Array.isArray(value)
      ? value.slice(0, 50).map((it) => Object.fromEntries(field.item.map((f) => [f.key, cleanField(f, it?.[f.key])])))
      : [];
    default: return String(value ?? '').slice(0, 300);
  }
}

export function sanitizeContent(input) {
  const out = {};
  for (const section of SCHEMA) for (const f of section.fields) out[f.key] = cleanField(f, input?.[f.key]);
  return out;
}

// ---------- Rendu HTML ----------

export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const icon = (name) => `<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${ICONS[name] || ICONS.course}"/></svg>`;

export const LISTS = {
  stats: (c) => c.stats.map((s) => `<div><p class="stat">${esc(s.valeur)}</p><p>${esc(s.label)}</p></div>`).join(''),
  concept: (c) => c.concept.map((k, i) => `<article class="card card-top"><p class="num">${String(i + 1).padStart(2, '0')}</p><h3>${esc(k.titre)}</h3><p>${esc(k.texte)}</p></article>`).join(''),
  epreuves: (c) => c.epreuves.map((e) => `<li>${icon(e.icone)}${esc(e.nom)}</li>`).join(''),
  programme: (c) => {
    const days = c.programme.length ? c.programme : DEFAULTS.programme;
    const tabs = days.map((d, i) => `<button role="tab" id="tab-${i + 1}" aria-controls="jour-${i + 1}" aria-selected="${i === 0}"${i ? ' tabindex="-1"' : ''}>${esc(d.onglet)}</button>`).join('');
    const panels = days.map((d, i) => {
      const items = String(d.activites || '').split('\n').map((l) => l.trim()).filter(Boolean).map((l) => {
        const [time, ...rest] = l.split('|');
        return rest.length
          ? `<li><span class="time">${esc(time.trim())}</span><span>${esc(rest.join('|').trim())}</span></li>`
          : `<li><span class="time"></span><span>${esc(l)}</span></li>`;
      }).join('');
      return `<div class="panel" role="tabpanel" id="jour-${i + 1}" aria-labelledby="tab-${i + 1}"${i ? ' hidden' : ''}><p class="panel-title">${esc(d.titre)}</p><ul class="timeline">${items}</ul></div>`;
    }).join('');
    return `<div class="tabs" role="tablist" aria-label="Jours du programme">${tabs}</div>${panels}`;
  },
  sponsors: (c) => NIVEAUX.map(([key, name]) => {
    const list = c.sponsors.filter((s) => s.niveau === key);
    const logos = list.length
      ? list.map((s) => {
          const img = s.logo ? `<img src="${esc(s.logo)}" alt="${esc(s.nom)}" loading="lazy">` : `<span>${esc(s.nom)}</span>`;
          const href = safeUrl(s.lien);
          return href ? `<a class="sponsor-logo" href="${esc(href)}" target="_blank" rel="noopener">${img}</a>` : `<div class="sponsor-logo">${img}</div>`;
        }).join('')
      : `<a class="placeholder" href="/devenir-sponsor?niveau=${key}">Votre logo ici</a>`;
    return `<div class="tier${key === 'officiel' ? ' tier-officiel' : ''}"><a class="tier-name" href="/devenir-sponsor?niveau=${key}">${name}</a>${logos}</div>`;
  }).join(''),
  galerie: (c) => c.galerie.filter((g) => g.image).map((g) =>
    `<figure class="gallery-item"><img src="${esc(g.image)}" alt="${esc(g.legende)}" loading="lazy" decoding="async"></figure>`).join(''),
  galerie_apercu: (c) => LISTS.galerie({ ...c, galerie: c.galerie.filter((g) => g.image).slice(0, 3) }),
  social: (c) => {
    const icons = {
      instagram: ['Instagram', '<rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.5" cy="6.5" r="1.3" fill="currentColor"/>'],
      tiktok: ['TikTok', '<path fill="currentColor" d="M16.6 3c.3 2.3 1.7 3.8 4 4v3.3c-1.5 0-2.9-.4-4-1.2v6.5a5.6 5.6 0 1 1-5.6-5.6l.9.1v3.3a2.3 2.3 0 1 0 1.5 2.2V3h3.2z"/>'],
      facebook: ['Facebook', '<path fill="currentColor" d="M14 8.5V6.8c0-.8.5-1 1-1h2.5V2h-3.4C10.4 2 9.6 4.7 9.6 6.4v2.1H7V12h2.6v10H14V12h3.1l.5-3.5H14z"/>'],
    };
    const parts = Object.entries(icons).filter(([k]) => safeUrl(c[k])).map(([k, [label, svg]]) =>
      `<a class="social-icon social-${k}" href="${esc(safeUrl(c[k]))}" target="_blank" rel="noopener" aria-label="Atlas Warrior sur ${label}"><svg viewBox="0 0 24 24" aria-hidden="true">${svg}</svg></a>`);
    if (c.contact_email) parts.push(`<a class="social-mail" href="mailto:${esc(c.contact_email)}">${esc(c.contact_email)}</a>`);
    return parts.join('') || 'Atlas Warrior';
  },
};
