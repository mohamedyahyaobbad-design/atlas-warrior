const form = document.querySelector('.form');
const params = new URLSearchParams(location.search);

// Niveau choisi depuis la page d'accueil (?niveau=gold)
const preset = params.get('niveau');
const radio = preset && form.querySelector(`input[name="niveau"][value="${CSS.escape(preset)}"]`);
if (radio) radio.checked = true;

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
