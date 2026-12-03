// Éditeur du contenu du site (back-office).
const $ = (id) => document.getElementById(id);
let schema = [];
let content = {};
let dirty = false;
let uid = 0;

function el(tag, attrs = {}, ...children) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === 'class') node.className = v;
    else if (k.startsWith('on')) node.addEventListener(k.slice(2), v);
    else if (v !== false && v !== null && v !== undefined) node.setAttribute(k, v === true ? '' : v);
  }
  for (const c of children) if (c !== null && c !== undefined) node.append(c instanceof Node ? c : document.createTextNode(c));
  return node;
}

async function api(path, options = {}) {
  const res = await fetch(path, { cache: 'no-store', ...options, headers: { 'X-AW-Admin': '1', ...(options.headers || {}) } });
  if (res.status === 401) { location.href = '/admin/login'; throw new Error('Non connecté'); }
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Erreur');
  return data;
}

function markDirty() {
  dirty = true;
  $('save-status').textContent = 'Modifications non enregistrées.';
}

function imageField(field, get, set) {
  const id = 'f' + (++uid);
  const preview = el('img', { alt: '', class: 'img-preview' });
  const empty = el('span', { class: 'hint' }, 'Aucune image');
  const status = el('span', { class: 'hint', role: 'status' });
  const refresh = () => {
    const v = get();
    preview.hidden = !v;
    if (v) preview.src = v;
    empty.hidden = !!v;
  };
  const input = el('input', { type: 'file', id, accept: 'image/png,image/jpeg,image/webp,image/gif', class: 'file-input' });
  input.addEventListener('change', async () => {
    const file = input.files[0];
    if (!file) return;
    status.textContent = 'Envoi de l\'image…';
    const fd = new FormData();
    fd.append('file', file);
    try {
      const data = await api('/api/admin/upload', { method: 'POST', body: fd });
      set(data.url);
      refresh();
      markDirty();
      status.textContent = 'Image envoyée. Pense à enregistrer.';
    } catch (e) { status.textContent = 'Erreur : ' + e.message; }
    input.value = '';
  });
  const remove = el('button', { type: 'button', class: 'link-btn', onclick: () => { set(''); refresh(); markDirty(); } }, 'Retirer l\'image');
  refresh();
  return el('div', { class: 'field' },
    el('label', { for: id }, field.label),
    el('div', { class: 'image-field' }, preview, empty, el('div', { class: 'image-actions' }, input, remove, status)),
    el('p', { class: 'hint' }, 'PNG, JPG, WEBP ou GIF, 1,5 Mo maximum.')
  );
}

function input(field, get, set) {
  if (field.type === 'image') return imageField(field, get, set);
  const id = 'f' + (++uid);
  let control;
  if (field.type === 'bool') {
    control = el('input', { type: 'checkbox', id });
    control.checked = !!get();
    control.addEventListener('change', () => { set(control.checked); markDirty(); });
    return el('label', { class: 'check toggle', for: id }, control, el('span', {}, field.label));
  }
  if (field.type === 'textarea') {
    control = el('textarea', { id, rows: field.key === 'activites' ? '5' : '3' });
  } else if (field.type === 'select') {
    control = el('select', { id }, ...field.options.map(([v, l]) => el('option', { value: v }, l)));
  } else {
    control = el('input', { id, type: field.type === 'url' ? 'url' : 'text' });
  }
  control.value = get() ?? '';
  control.addEventListener('input', () => { set(control.value); markDirty(); });
  return el('div', { class: 'field' }, el('label', { for: id }, field.label), control);
}

function listField(field) {
  const wrap = el('div', { class: 'list-field' });
  const render = () => {
    const items = content[field.key] || (content[field.key] = []);
    const move = (i, d) => { const j = i + d; if (j < 0 || j >= items.length) return; [items[i], items[j]] = [items[j], items[i]]; markDirty(); render(); };
    wrap.replaceChildren(
      el('p', { class: 'list-label' }, field.label + ` (${items.length})`),
      ...items.map((item, i) => el('div', { class: 'list-item' },
        el('div', { class: 'list-item-head' },
          el('strong', {}, `${i + 1}. ${item[field.item[0].key] || item[field.item[1]?.key] || 'Nouvel élément'}`),
          el('div', { class: 'list-item-actions' },
            el('button', { type: 'button', class: 'link-btn', 'aria-label': `Monter l'élément ${i + 1}`, onclick: () => move(i, -1) }, '↑ Monter'),
            el('button', { type: 'button', class: 'link-btn', 'aria-label': `Descendre l'élément ${i + 1}`, onclick: () => move(i, 1) }, '↓ Descendre'),
            el('button', { type: 'button', class: 'link-btn danger', onclick: () => {
              if (!confirm('Supprimer cet élément ?')) return;
              items.splice(i, 1); markDirty(); render();
            } }, 'Supprimer')
          )
        ),
        el('div', { class: 'grid-2' }, ...field.item.map((f) => input(f, () => item[f.key], (v) => { item[f.key] = v; })))
      )),
      el('button', { type: 'button', class: 'btn btn-outline', onclick: () => {
        const blank = Object.fromEntries(field.item.map((f) => [f.key, f.type === 'select' ? f.options[0][0] : '']));
        items.push(blank); markDirty(); render();
      } }, '+ Ajouter')
    );
  };
  render();
  return wrap;
}

function renderForm() {
  $('sections').replaceChildren(...schema.map((section, i) => el('details', { class: 'content-section', open: i < 2 },
    el('summary', {}, section.title),
    el('div', { class: 'section-body' }, ...section.fields.map((f) =>
      f.type === 'list' ? listField(f) : input(f, () => content[f.key], (v) => { content[f.key] = v; })
    ))
  )));
}

async function load() {
  const data = await api('/api/admin/content');
  schema = data.schema;
  content = data.content;
  $('user').textContent = 'Connecté : ' + data.user;
  if (data.updated) $('updated').textContent = `Dernière modification : ${data.updated.updated_at} (UTC) par ${data.updated.updated_by}`;
  renderForm();
}

$('content-form').addEventListener('submit', async (e) => {
  e.preventDefault();
  $('save-status').textContent = 'Enregistrement…';
  try {
    const data = await api('/api/admin/content', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ content }),
    });
    content = data.content;
    dirty = false;
    $('save-status').textContent = 'Enregistré ! Le site est à jour.';
    $('updated').textContent = 'Dernière modification : à l\'instant';
  } catch (err) { $('save-status').textContent = 'Erreur : ' + err.message; }
});

window.addEventListener('beforeunload', (e) => { if (dirty) { e.preventDefault(); e.returnValue = ''; } });
$('logout').addEventListener('click', async () => {
  await api('/api/admin/logout', { method: 'POST' }).catch(() => {});
  location.href = '/admin/login';
});

load().catch((e) => { $('save-status').textContent = 'Erreur : ' + e.message; });
