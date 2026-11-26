const form = document.querySelector('.form');
const params = new URLSearchParams(location.search);
const participant = document.querySelectorAll('.participant');
const equipe = document.querySelector('.equipe');

function update() {
  const formule = form.querySelector('input[name="formule"]:checked').value;
  const isSpectateur = formule === 'spectateur';
  participant.forEach((el) => {
    el.hidden = isSpectateur;
    el.querySelectorAll('input, select').forEach((f) => {
      if (f.name !== 'universite' && f.name !== 'ville') f.required = !isSpectateur;
    });
  });
  equipe.hidden = formule !== 'equipe';
  equipe.querySelectorAll('input, textarea').forEach((f) => { f.required = formule === 'equipe'; });
}

// Formule choisie depuis la page d'accueil (?formule=equipe)
const preset = params.get('formule');
const radio = preset && form.querySelector(`input[name="formule"][value="${CSS.escape(preset)}"]`);
if (radio) radio.checked = true;

form.querySelectorAll('input[name="formule"]').forEach((r) => r.addEventListener('change', update));
update();

// Erreurs renvoyées par le serveur
const erreur = params.get('erreur');
if (erreur) {
  document.getElementById('erreur').hidden = false;
  erreur.split(',').forEach((name) => {
    const field = form.querySelector(`[name="${CSS.escape(name)}"]`);
    if (field) field.setAttribute('aria-invalid', 'true');
  });
}

// Vérification avant envoi
form.addEventListener('submit', (e) => {
  let first = null;
  form.querySelectorAll('[required]').forEach((f) => {
    if (f.closest('[hidden]')) return;
    const ok = f.type === 'checkbox' ? f.checked : f.checkValidity() && f.value.trim() !== '';
    f.setAttribute('aria-invalid', ok ? 'false' : 'true');
    if (!ok && !first) first = f;
  });
  if (first) {
    e.preventDefault();
    document.getElementById('erreur').hidden = false;
    first.focus();
  }
});
