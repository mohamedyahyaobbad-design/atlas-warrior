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
    { key: 'hero_logo', label: 'Logo (image)', type: 'image' },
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
      { key: 'onglet', label: 'Onglet (ex. : Jeu. 17 juin)', type: 'text' },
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
  seo_titre: "Atlas Warrior – Course d'obstacles à Casablanca | 17-19 juin 2027",
  seo_description: "Atlas Warrior, la course d'obstacles ouverte aux hommes et aux femmes à Casablanca. 3 jours au Parc de la Ligue arabe : course, remise des trophées et soirée artistique. Inscris-toi seul ou en équipe.",
  contact_email: '',
  instagram: '',
  tiktok: '',
  footer_slogan: 'Dépasse tes limites à Casablanca',
  hero_badge1: '1re édition',
  hero_badge2: 'Événement sportif indépendant',
  hero_titre1: 'Dépasse tes limites',
  hero_titre2: 'à Casablanca',
  hero_texte: "La course d'obstacles Atlas Warrior, ouverte aux hommes et aux femmes. 3 jours au cœur de Casablanca : accueil, préparation, puis la course et une soirée artistique.",
  hero_dates: '17 · 18 · 19 juin 2027',
  hero_dates_note: '(à confirmer)',
  hero_lieu: 'Parc de la Ligue arabe',
  hero_bouton1: "Je m'inscris",
  hero_bouton2: 'Inscrire mon équipe',
  hero_logo: '/assets/img/logo-atlas-warrior-noir.png',
  stats: [
    { valeur: '3 jours', label: 'de compétition' },
    { valeur: '[XX]', label: 'obstacles' },
    { valeur: '[XX]', label: 'participants attendus' },
    { valeur: '1 soirée', label: 'artistique de clôture' },
  ],
  concept_titre: 'Le concept',
  concept: [
    { titre: 'Courage', texte: "Ose te lancer sur le parcours et affronte chaque obstacle, dans l'esprit Atlas Warrior." },
    { titre: 'Persévérance', texte: "Continue malgré l'effort, jusqu'à la ligne d'arrivée et la remise des trophées." },
    { titre: 'Solidarité', texte: "Seul ou en équipe, hommes et femmes : on s'entraide et on avance ensemble." },
  ],
  epreuves_titre: 'Les épreuves',
  epreuves: [
    { nom: 'Course', icone: 'course' }, { nom: 'Obstacle', icone: 'obstacle' }, { nom: 'Suspension', icone: 'suspension' },
    { nom: 'Escalade', icone: 'escalade' }, { nom: 'Force', icone: 'force' }, { nom: 'Endurance', icone: 'endurance' },
    { nom: 'Mixte', icone: 'mixte' },
  ],
  programme_titre: 'Programme',
  programme: [
    { onglet: 'Jeu. 17 juin', titre: 'Jour 1 · Accueil', activites: '[HEURE] | Accueil des participants\n[HEURE] | Retrait des dossards' },
    { onglet: 'Ven. 18 juin', titre: 'Jour 2 · Préparation', activites: '[HEURE] | Préparation des participants\n[HEURE] | [DÉTAIL À PRÉCISER]' },
    { onglet: 'Sam. 19 juin', titre: 'Jour 3 · Course et soirée', activites: "Journée | Course d'obstacles Atlas Warrior\n[HEURE] | Remise des trophées\nAprès la course | Soirée artistique, le temps fort qui clôture les trois jours" },
  ],
  programme_note: "Programme provisoire, à confirmer par l'organisation.",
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
  acces_lieu: 'Parc de la Ligue arabe, centre de Casablanca',
  acces_texte: 'Tramway : station Parc de la Ligue arabe. Entrée participants : [PORTE À PRÉCISER]. Parking vélos et trottinettes sur place.',
  acces_lien_maps: 'https://www.google.com/maps/search/?api=1&query=Parc+de+la+Ligue+Arabe+Casablanca',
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
  social: (c) => {
    const parts = [];
    if (safeUrl(c.instagram)) parts.push(`<a href="${esc(safeUrl(c.instagram))}" target="_blank" rel="noopener">Instagram</a>`);
    if (safeUrl(c.tiktok)) parts.push(`<a href="${esc(safeUrl(c.tiktok))}" target="_blank" rel="noopener">TikTok</a>`);
    if (c.contact_email) parts.push(`<a href="mailto:${esc(c.contact_email)}">${esc(c.contact_email)}</a>`);
    return parts.join(' · ') || 'Atlas Warrior';
  },
};
