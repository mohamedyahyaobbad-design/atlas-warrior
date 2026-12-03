// Reçoit le formulaire « Devenir sponsor » et l'enregistre dans la base D1 (binding DB).
const NIVEAUX = ['officiel', 'gold', 'silver', 'bronze', 'a-definir'];
const TYPES = ['financier', 'en-nature', 'mediatique', 'stand'];
const BUDGETS = ['', 'moins-20k', '20k-50k', '50k-100k', 'plus-100k', 'a-discuter'];

function clean(value, max = 200) {
  return String(value ?? '').trim().slice(0, max);
}

function back(url, params) {
  const target = new URL('/devenir-sponsor.html', url);
  Object.entries(params).forEach(([k, v]) => target.searchParams.set(k, v));
  return Response.redirect(target.toString(), 303);
}

export async function onRequestPost({ request, env }) {
  const form = await request.formData();

  // Anti-spam : ce champ est invisible pour les humains.
  if (clean(form.get('site_web'))) {
    return Response.redirect(new URL('/merci-sponsor.html', request.url).toString(), 303);
  }

  const data = {
    entreprise: clean(form.get('entreprise'), 150),
    secteur: clean(form.get('secteur'), 100),
    site_entreprise: clean(form.get('site_entreprise'), 200),
    contact_nom: clean(form.get('contact_nom'), 120),
    fonction: clean(form.get('fonction'), 100),
    email: clean(form.get('email'), 120).toLowerCase(),
    telephone: clean(form.get('telephone'), 30),
    ville: clean(form.get('ville'), 80),
    niveau: clean(form.get('niveau'), 20),
    types: form.getAll('types_partenariat').map((t) => clean(t, 20)).filter((t) => TYPES.includes(t)),
    budget: clean(form.get('budget'), 20),
    message: clean(form.get('message'), 2000),
  };

  const errors = [];
  if (!data.entreprise) errors.push('entreprise');
  if (!data.contact_nom) errors.push('contact_nom');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) errors.push('email');
  if (!/^[+0-9 ().-]{8,20}$/.test(data.telephone)) errors.push('telephone');
  if (!NIVEAUX.includes(data.niveau)) errors.push('niveau');
  if (!BUDGETS.includes(data.budget)) errors.push('budget');
  if (form.get('consentement') !== 'oui') errors.push('consentement');

  if (errors.length) {
    return back(request.url, { niveau: data.niveau || '', erreur: errors.join(',') });
  }

  try {
    await env.DB.prepare(
      `INSERT INTO sponsors (entreprise, secteur, site_web_entreprise, contact_nom, fonction, email, telephone, ville, niveau, types_partenariat, budget, message)
       VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10, ?11, ?12)`
    ).bind(
      data.entreprise, data.secteur, data.site_entreprise, data.contact_nom, data.fonction,
      data.email, data.telephone, data.ville, data.niveau, data.types.join(', '), data.budget, data.message
    ).run();
  } catch (e) {
    return back(request.url, { niveau: data.niveau, erreur: 'serveur' });
  }

  const merci = new URL('/merci-sponsor.html', request.url);
  merci.searchParams.set('entreprise', data.entreprise);
  return Response.redirect(merci.toString(), 303);
}

export async function onRequestGet({ request }) {
  return Response.redirect(new URL('/devenir-sponsor.html', request.url).toString(), 302);
}
