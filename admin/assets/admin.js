// Back-office Atlas Warrior : liste, filtres, statuts, notes, suppression, export.
const state = { type: 'inscriptions', rows: [], columns: [], statuts: [], open: null };
const GROUP = { inscriptions: ['formule', 'Formule'], sponsors: ['niveau', 'Niveau'] };
const SUMMARY = {
  inscriptions: ['id', 'created_at', 'formule', 'prenom', 'nom', 'telephone', 'email', 'statut'],
  sponsors: ['id', 'created_at', 'niveau', 'entreprise', 'contact_nom', 'telephone', 'email', 'statut'],
};
const $ = (id) => document.getElementById(id);

function el(tag, attrs = {}, ...children) {
  const node = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === 'class') node.className = v;
    else if (k.startsWith('on')) node.addEventListener(k.slice(2), v);
    else node.setAttribute(k, v);
  }
  for (const c of children) node.append(c instanceof Node ? c : document.createTextNode(c ?? ''));
  return node;
}

async function api(path, body) {
  const res = await fetch(path, body ? {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'X-AW-Admin': '1' },
    body: JSON.stringify(body),
  } : { cache: 'no-store' });
  if (res.status === 401) { location.href = '/admin/login'; throw new Error('Non connecté'); }
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || 'Erreur');
  return data;
}

function label(col) {
  return (state.columns.find(([c]) => c === col) || [col, col])[1];
}

async function load() {
  $('status').textContent = 'Chargement…';
  const data = await api(`/api/admin/data?type=${state.type}`);
  Object.assign(state, { rows: data.rows, columns: data.columns, statuts: data.statuts, open: null });
  $('user').textContent = 'Connecté : ' + data.user;
  for (const [k, n] of Object.entries(data.counts)) document.querySelector(`[data-count="${k}"]`).textContent = n;
  $('export').href = `/api/admin/export?type=${state.type}`;

  const fs = $('filter-statut');
  fs.replaceChildren(el('option', { value: '' }, 'Tous'), ...state.statuts.map((s) => el('option', { value: s }, s)));
  const [groupCol, groupLabel] = GROUP[state.type];
  $('filter-group-label').textContent = groupLabel;
  const groups = [...new Set(state.rows.map((r) => r[groupCol]).filter(Boolean))].sort();
  $('filter-group').replaceChildren(el('option', { value: '' }, 'Toutes'), ...groups.map((g) => el('option', { value: g }, g)));
  render();
}

function filtered() {
  const q = $('search').value.trim().toLowerCase();
  const st = $('filter-statut').value;
  const gr = $('filter-group').value;
  const groupCol = GROUP[state.type][0];
  return state.rows.filter((r) =>
    (!st || r.statut === st) &&
    (!gr || r[groupCol] === gr) &&
    (!q || Object.values(r).some((v) => String(v ?? '').toLowerCase().includes(q)))
  );
}

function renderStats() {
  const groupCol = GROUP[state.type][0];
  const byGroup = {};
  state.rows.forEach((r) => { byGroup[r[groupCol] || '—'] = (byGroup[r[groupCol] || '—'] || 0) + 1; });
  const byStatut = {};
  state.rows.forEach((r) => { byStatut[r.statut] = (byStatut[r.statut] || 0) + 1; });
  const card = (title, value) => el('div', { class: 'stat-card' }, el('p', { class: 'stat-value' }, String(value)), el('p', {}, title));
  $('stats').replaceChildren(
    card('Total', state.rows.length),
    ...Object.entries(byGroup).map(([k, v]) => card(k, v)),
    ...state.statuts.filter((s) => byStatut[s]).map((s) => card('Statut : ' + s, byStatut[s]))
  );
}

function statutSelect(row) {
  const sel = el('select', { 'aria-label': 'Statut de la ligne ' + row.id, class: 'statut' },
    ...state.statuts.map((s) => { const o = el('option', { value: s }, s); if (s === row.statut) o.selected = true; return o; }));
  sel.addEventListener('change', async () => {
    try {
      await api('/api/admin/update', { type: state.type, id: row.id, statut: sel.value });
      row.statut = sel.value;
      $('status').textContent = `Statut de la ligne ${row.id} enregistré : ${sel.value}`;
      renderStats();
    } catch (e) { $('status').textContent = 'Erreur : ' + e.message; }
  });
  return sel;
}

function details(row, span) {
  const list = el('dl', { class: 'details' });
  state.columns.forEach(([c, l]) => {
    if (['note', 'statut'].includes(c)) return;
    list.append(el('dt', {}, l), el('dd', {}, row[c] ?? '—'));
  });
  const note = el('textarea', { rows: '3', id: 'note-' + row.id });
  note.value = row.note || '';
  const save = el('button', { class: 'btn btn-red', type: 'button', onclick: async () => {
    try {
      await api('/api/admin/update', { type: state.type, id: row.id, note: note.value });
      row.note = note.value;
      $('status').textContent = `Note de la ligne ${row.id} enregistrée.`;
    } catch (e) { $('status').textContent = 'Erreur : ' + e.message; }
  } }, 'Enregistrer la note');
  const del = el('button', { class: 'btn btn-outline btn-danger', type: 'button', onclick: async () => {
    if (!confirm(`Supprimer définitivement la ligne ${row.id} ?`)) return;
    try {
      await api('/api/admin/delete', { type: state.type, id: row.id });
      state.rows = state.rows.filter((r) => r.id !== row.id);
      $('status').textContent = `Ligne ${row.id} supprimée.`;
      render();
    } catch (e) { $('status').textContent = 'Erreur : ' + e.message; }
  } }, 'Supprimer');
  return el('tr', { class: 'details-row' }, el('td', { colspan: String(span) },
    list,
    el('div', { class: 'field' }, el('label', { for: 'note-' + row.id }, 'Note interne (visible seulement par l\'équipe)'), note),
    el('div', { class: 'details-actions' }, save, del)
  ));
}

function render() {
  renderStats();
  const cols = SUMMARY[state.type];
  $('thead').replaceChildren(...cols.map((c) => el('th', { scope: 'col' }, label(c))), el('th', { scope: 'col' }, 'Détails'));
  const rows = filtered();
  const body = [];
  rows.forEach((r) => {
    const tr = el('tr', {}, ...cols.map((c) => el('td', {}, c === 'statut' ? statutSelect(r) : (r[c] ?? '—'))));
    const isOpen = state.open === r.id;
    tr.append(el('td', {}, el('button', {
      class: 'link-btn', type: 'button', 'aria-expanded': String(isOpen),
      onclick: () => { state.open = isOpen ? null : r.id; render(); },
    }, isOpen ? 'Fermer' : 'Voir')));
    body.push(tr);
    if (isOpen) body.push(details(r, cols.length + 1));
  });
  if (!rows.length) body.push(el('tr', {}, el('td', { colspan: String(cols.length + 1), class: 'empty' }, 'Aucune ligne pour le moment.')));
  $('tbody').replaceChildren(...body);
  $('status').textContent = `${rows.length} ligne(s) affichée(s) sur ${state.rows.length}.`;
}

document.querySelectorAll('.admin-tabs [role="tab"]').forEach((tab) => tab.addEventListener('click', () => {
  document.querySelectorAll('.admin-tabs [role="tab"]').forEach((t) => t.setAttribute('aria-selected', String(t === tab)));
  state.type = tab.dataset.type;
  $('search').value = '';
  load().catch((e) => { $('status').textContent = 'Erreur : ' + e.message; });
}));
['search', 'filter-statut', 'filter-group'].forEach((id) => $(id).addEventListener('input', render));
$('logout').addEventListener('click', async () => {
  await api('/api/admin/logout', {}).catch(() => {});
  location.href = '/admin/login';
});

load().catch((e) => { $('status').textContent = 'Erreur : ' + e.message; });
