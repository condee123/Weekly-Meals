// ==========================================================================
// Weekly Meals – our meals (meals.html)
// The meal library: search it, add new meals, and edit ingredients.
// ==========================================================================

let editingId = null;     // id of the meal in the editor, or '' for a new one

function drawMeals() {
  const q = $('#search').value.trim().toLowerCase();
  const counts = timesChosen();
  const sort = $('#sort').value;
  let meals = allMeals().filter(m =>
    !q || m.name.toLowerCase().includes(q) || (m.tags || []).some(t => t.includes(q)) || (m.source || '').toLowerCase().includes(q));

  meals.sort((a, b) => (sort === 'popular' ? (counts[b.id] || 0) - (counts[a.id] || 0) : 0) || a.name.localeCompare(b.name));

  $('#mealCount').textContent = `${allMeals().length} meals`;

  // Newly added recipes this user hasn't added yet
  const fresh = ADDED.filter(m => isNewlyAdded(m) && !inLibrary(m.id) && !App.state.dismissed.includes(m.id));
  $('#newBox').hidden = !fresh.length;
  $('#newList').innerHTML = fresh.map(m => `
    <div class="new-item">
      <div>
        <b>${esc(m.name)}</b>
        <span class="hint">${esc([mealSourceText(m), ...(m.tags || []).slice(0, 3)].filter(Boolean).join(' · '))}${m.link ? ` · <a href="${esc(m.link)}" target="_blank" rel="noopener">recipe ↗</a>` : ''}</span>
      </div>
      <div class="toolbar">
        <button type="button" class="small" data-action="new-add" data-id="${esc(m.id)}">＋ Add</button>
        <button type="button" class="ghost small" data-action="new-skip" data-id="${esc(m.id)}">Not for us</button>
      </div>
    </div>`).join('');
  $('#mealList').innerHTML = meals.map(m => `
    <article class="meal-card">
      <div class="meal-card-head">
        <h3>${esc(m.name)}</h3>
        ${mealSourceText(m) ? `<span class="pill pill--src">${esc(mealSourceText(m))}</span>` : ''}
      </div>
      <div class="night-tags">${(m.tags || []).map(t => `<span class="pill">${esc(t)}</span>`).join('')}</div>
      <p class="hint">${m.ingredients.length} ingredients · serves ${m.serves} · chosen ${counts[m.id] || 0} ${(counts[m.id] || 0) === 1 ? 'time' : 'times'}</p>
      <button type="button" class="ghost small" data-action="edit" data-id="${esc(m.id)}">View / edit</button>
    </article>`).join('') || '<p class="empty">No meals match that search.</p>';
}

// ---------- Editor ----------

// Only web links are kept (anything else gets https:// in front)
function cleanLink(v) {
  v = v.trim();
  if (!v) return '';
  return /^https?:\/\//i.test(v) ? v : 'https://' + v.replace(/^[a-z]+:\/*/i, '');
}

function ingredientRow(ing = ['', '', '', 'veg']) {
  const [name, qty, unit, aisle] = ing;
  return `
    <div class="ing-row">
      <input class="ing-name" placeholder="Ingredient" value="${esc(name)}" aria-label="Ingredient">
      <input class="ing-qty" type="number" min="0" step="any" placeholder="Qty" value="${esc(qty)}" aria-label="Quantity">
      <select class="ing-unit" aria-label="Unit">
        ${UNITS.map(u => `<option value="${u}"${u === unit ? ' selected' : ''}>${u || 'each'}</option>`).join('')}
      </select>
      <select class="ing-aisle" aria-label="Aisle">
        ${Object.entries(AISLES).map(([k, v]) => `<option value="${k}"${k === aisle ? ' selected' : ''}>${esc(v.replace(/ \(.*\)/, ''))}</option>`).join('')}
      </select>
      <button type="button" class="ghost small" data-action="del-ing" aria-label="Remove ingredient">✕</button>
    </div>`;
}

function openEditor(id) {
  editingId = id;
  const m = id ? mealById(id) : { name: '', source: '', serves: 4, tags: [], notes: '', ingredients: [] };
  $('#edTitle').textContent = id ? `Edit: ${m.name}` : 'Add a new meal';
  $('#edName').value = m.name;
  $('#edSource').value = m.source === 'Idea' ? '' : (m.source || '');
  $('#edServes').value = m.serves || 4;
  $('#edTags').value = (m.tags || []).join(', ');
  $('#edNotes').value = m.notes || '';
  $('#edLink').value = m.link || '';
  $('#ingRows').innerHTML = (m.ingredients.length ? m.ingredients : [undefined, undefined, undefined]).map(i => ingredientRow(i)).join('');
  $('#edDelete').hidden = !id;
  $('#edMsg').textContent = '';
  $('#editor').hidden = false;
  $('#library').hidden = true;
  window.scrollTo(0, 0);
  $('#edName').focus();
}

function closeEditor() {
  editingId = null;
  $('#editor').hidden = true;
  if (!allMeals().length) { openPicker(); return; }
  $('#library').hidden = false;
  drawMeals();
}

function saveEditor() {
  const name = $('#edName').value.trim();
  if (!name) { $('#edMsg').textContent = 'Give the meal a name.'; return; }
  const ingredients = [...document.querySelectorAll('.ing-row')].map(r => [
    r.querySelector('.ing-name').value.trim(),
    Number(r.querySelector('.ing-qty').value) || 0,
    r.querySelector('.ing-unit').value,
    r.querySelector('.ing-aisle').value,
  ]).filter(i => i[0]);
  if (!ingredients.length) { $('#edMsg').textContent = 'Add at least one ingredient so it can go on the shopping list.'; return; }
  if (ingredients.some(i => !i[1])) { $('#edMsg').textContent = 'Every ingredient needs a quantity.'; return; }

  const meal = {
    id: editingId || uniqueMealId(name),
    name,
    source: $('#edSource').value.trim(),
    serves: Math.max(1, Number($('#edServes').value) || 4),
    tags: $('#edTags').value.split(',').map(t => t.trim().toLowerCase()).filter(Boolean),
    notes: $('#edNotes').value.trim(),
    link: cleanLink($('#edLink').value),
    ingredients,
  };
  const i = App.state.meals.findIndex(m => m.id === meal.id);
  if (i >= 0) App.state.meals[i] = meal; else App.state.meals.push(meal);
  saveState();
  toast(`${meal.name} saved`);
  closeEditor();
}

function deleteMeal() {
  const m = mealById(editingId);
  if (!m || !confirm(`Remove "${m.name}" from your meals? Any week it is planned in will show that night as empty.`)) return;
  // Any week that had it planned now shows that night as empty
  App.state.meals = App.state.meals.filter(x => x.id !== editingId);
  saveState();
  toast(`${m.name} removed`);
  closeEditor();
}

// ---------- Choose from the full list ----------

const picked = new Set();

function drawPicker() {
  const q = $('#pickSearch').value.trim().toLowerCase();
  const list = BUILT_IN_MEALS
    .filter(m => !inLibrary(m.id))
    .filter(m => !q || m.name.toLowerCase().includes(q) || (m.tags || []).some(t => t.includes(q)))
    .sort((a, b) => a.name.localeCompare(b.name));
  $('#pickList').innerHTML = list.map(m => `
    <label class="pick-item${picked.has(m.id) ? ' on' : ''}">
      <input type="checkbox" data-pick="${esc(m.id)}"${picked.has(m.id) ? ' checked' : ''}>
      <span>
        <b>${esc(m.name)}</b>${isNewlyAdded(m) ? ' <span class="pill pill--match">New</span>' : ''}
        <span class="hint">${(m.tags || []).slice(0, 4).map(esc).join(' · ')}</span>
      </span>
    </label>`).join('') || '<p class="empty">No more meals match. Add your own instead.</p>';
  $('#pickAdd').textContent = picked.size ? `Add ${picked.size} ${picked.size === 1 ? 'meal' : 'meals'}` : 'Add the ticked meals';
  $('#pickAdd').disabled = !picked.size;
}

function openPicker() {
  picked.clear();
  $('#pickSearch').value = '';
  const first = !allMeals().length;
  $('#pickTitle').textContent = first ? `Welcome ${currentName()}: choose the meals you usually eat` : 'Add meals from the full list';
  $('#pickCancel').hidden = first;
  $('#picker').hidden = false;
  $('#library').hidden = true;
  $('#editor').hidden = true;
  drawPicker();
  window.scrollTo(0, 0);
}

function closePicker() {
  $('#picker').hidden = true;
  $('#library').hidden = false;
  history.replaceState(null, '', 'meals.html');
  drawMeals();
}

function addPicked() {
  BUILT_IN_MEALS.filter(m => picked.has(m.id) && !inLibrary(m.id)).forEach(m => App.state.meals.push(clone(m)));
  saveState();
  toast(`${picked.size} ${picked.size === 1 ? 'meal' : 'meals'} added`);
  const firstTime = new URLSearchParams(location.search).get('setup');
  picked.clear();
  if (firstTime) { flushCloud().finally(() => { location.href = 'week.html'; }); return; }
  closePicker();
}

// ---------- Events ----------

document.addEventListener('click', e => {
  const b = e.target.closest('[data-action]');
  if (!b) return;
  switch (b.dataset.action) {
    case 'edit': openEditor(b.dataset.id); break;
    case 'new': openEditor(''); break;
    case 'pick': openPicker(); break;
    case 'new-add':
      addIdeaToLibrary(b.dataset.id);
      toast(`${mealById(b.dataset.id).name} added`);
      drawMeals();
      break;
    case 'new-skip':
      App.state.dismissed.push(b.dataset.id);
      saveState();
      drawMeals();
      break;
    case 'new-all':
      ADDED.filter(m => isNewlyAdded(m) && !inLibrary(m.id) && !App.state.dismissed.includes(m.id)).forEach(m => App.state.meals.push(clone(m)));
      saveState();
      toast('Added');
      drawMeals();
      break;
    case 'pick-add': addPicked(); break;
    case 'pick-cancel': closePicker(); break;
    case 'pick-own': $('#picker').hidden = true; openEditor(''); break;
    case 'pick-all':
      document.querySelectorAll('[data-pick]').forEach(c => picked.add(c.dataset.pick));
      drawPicker();
      break;
    case 'pick-none': picked.clear(); drawPicker(); break;
    case 'add-ing':
      $('#ingRows').insertAdjacentHTML('beforeend', ingredientRow());
      $('#ingRows').lastElementChild.querySelector('input').focus();
      break;
    case 'del-ing': b.closest('.ing-row').remove(); break;
    case 'ed-cancel': closeEditor(); break;
    case 'ed-delete': deleteMeal(); break;
    default: break;
  }
});

$('#edForm').addEventListener('submit', e => { e.preventDefault(); saveEditor(); });
$('#search').addEventListener('input', drawMeals);
$('#pickSearch').addEventListener('input', drawPicker);
document.addEventListener('change', e => {
  const id = e.target.dataset.pick;
  if (!id) return;
  if (e.target.checked) picked.add(id); else picked.delete(id);
  drawPicker();
});
$('#sort').addEventListener('change', drawMeals);

App.onChange = () => { if (editingId === null && $('#picker').hidden) drawMeals(); };
drawMeals();
if (new URLSearchParams(location.search).get('setup') || !allMeals().length) openPicker();
const want = new URLSearchParams(location.search).get('edit');
if (want && mealById(want)) openEditor(want);
