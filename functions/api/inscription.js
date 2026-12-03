import { loadContent } from '../_lib/content.js';
// Reçoit le formulaire d'inscription et l'enregistre dans la base D1 (binding DB).
const FORMULES = ['solo', 'equipe', 'spectateur'];
const SEXES = ['femme', 'homme'];
const TAILLES = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];
const NIVEAUX = ['debutant', 'intermediaire', 'confirme'];

function clean(value, max = 200) {
  return String(value ?? '').trim().slice(0, max);
}

function back(url, params) {
  const target = new URL('/inscription.html', url);
  Object.entries(params).forEach(([k, v]) => target.searchParams.set(k, v));
  return Response.redirect(target.toString(), 303);
}

export async function onRequestPost({ request, env }) {
  const content = await loadContent(env);
  if (!content.inscriptions_ouvertes) {
    return Response.redirect(new URL('/inscription', request.url).toString(), 303);
  }
  const form = await request.formData();

  // Anti-spam : ce champ est invisible pour les humains.
  if (clean(form.get('site_web'))) {
    return Response.redirect(new URL('/merci.html', request.url).toString(), 303);
  }

  const formule = clean(form.get('formule'), 20);
  const data = {
    prenom: clean(form.get('prenom'), 80),
    nom: clean(form.get('nom'), 80),
    email: clean(form.get('email'), 120).toLowerCase(),
    telephone: clean(form.get('telephone'), 30),
    sexe: clean(form.get('sexe'), 10),
    date_naissance: clean(form.get('date_naissance'), 10),
    universite: clean(form.get('universite'), 150),
    filiere: clean(form.get('filiere'), 120),
    ville: clean(form.get('ville'), 80),
    taille_tshirt: clean(form.get('taille_tshirt'), 4),
    niveau: clean(form.get('niveau'), 20),
    nom_equipe: clean(form.get('nom_equipe'), 80),
    membres_equipe: clean(form.get('membres_equipe'), 1000),
    comment_connu: clean(form.get('comment_connu'), 60),
    message: clean(form.get('message'), 1000),
  };

  const errors = [];
  if (!FORMULES.includes(formule)) errors.push('formule');
  if (!data.prenom) errors.push('prenom');
  if (!data.nom) errors.push('nom');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) errors.push('email');
  if (!/^[+0-9 ().-]{8,20}$/.test(data.telephone)) errors.push('telephone');
  if (form.get('consentement') !== 'oui') errors.push('consentement');

  if (formule !== 'spectateur') {
    if (!SEXES.includes(data.sexe)) errors.push('sexe');
    if (!/^\d{4}-\d{2}-\d{2}$/.test(data.date_naissance)) errors.push('date_naissance');
    if (!TAILLES.includes(data.taille_tshirt)) errors.push('taille_tshirt');
    if (!NIVEAUX.includes(data.niveau)) errors.push('niveau');
    if (form.get('reglement') !== 'oui') errors.push('reglement');
  }
  if (formule === 'equipe') {
    if (!data.nom_equipe) errors.push('nom_equipe');
    if (!data.membres_equipe) errors.push('membres_equipe');
  }

  if (errors.length) {
    return back(request.url, { formule: formule || 'solo', erreur: errors.join(',') });
  }

  try {
    await env.DB.prepare(
      `INSERT INTO inscriptions (formule, prenom, nom, email, telephone, sexe, date_naissance, universite, filiere, ville, taille_tshirt, niveau, nom_equipe, membres_equipe, comment_connu, message)
       VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10, ?11, ?12, ?13, ?14, ?15, ?16)`
    ).bind(
      formule, data.prenom, data.nom, data.email, data.telephone, data.sexe, data.date_naissance,
      data.universite, data.filiere, data.ville, data.taille_tshirt, data.niveau,
      data.nom_equipe, data.membres_equipe, data.comment_connu, data.message
    ).run();
  } catch (e) {
    return back(request.url, { formule, erreur: 'serveur' });
  }

  const merci = new URL('/merci.html', request.url);
  merci.searchParams.set('formule', formule);
  merci.searchParams.set('prenom', data.prenom);
  return Response.redirect(merci.toString(), 303);
}

export async function onRequestGet({ request }) {
  return Response.redirect(new URL('/inscription.html', request.url).toString(), 302);
}
