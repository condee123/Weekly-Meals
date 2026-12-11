// ==========================================================================
// Weekly Meals – shopping list (shopping.html)
// Every ingredient for the week's meals, scaled to the people each night,
// added together and grouped by aisle. Ticks are saved per week.
// ==========================================================================

let shopKey = currentWeekKey();

function itemRow(item, plan) {
  const checked = !!plan.checked[item.key];
  const id = 'c' + btoa(unescape(encodeURIComponent(item.key))).replace(/[^a-z0-9]/gi, '');
  return `
    <li class="shop-item${checked ? ' done' : ''}">
      <input type="checkbox" id="${id}" data-key="${esc(item.key)}"${checked ? ' checked' : ''}>
      <label for="${id}">
        <span class="shop-name">${esc(item.name)}</span>
        <span class="shop-qty">${esc(item.qty === null ? '' : fmtQty(item.qty, item.unit))}</span>
        ${item.meals ? `<span class="shop-for">for ${esc(item.meals.join(', '))}</span>` : ''}
      </label>
      ${item.extra ? `<button type="button" class="ghost small" data-action="del-extra" data-key="${esc(item.key)}" aria-label="Remove ${esc(item.name)}">✕</button>` : ''}
    </li>`;
}

function drawShopping() {
  shopKey = currentWeekKey();
  const plan = getPlan(shopKey);
  const groups = buildShopping(shopKey);
  const hideDone = !!App.state.settings.hideTicked;

  $('#weekTitle').textContent = weekLabel(shopKey);
  $('#hideDone').checked = hideDone;
  document.body.classList.toggle('hide-done', hideDone);

  // Meals this week
  const start = parseISO(shopKey);
  const meals = plan.nights.map((n, i) => ({ n, d: addDays(start, i), m: n.mealId && mealById(n.mealId) })).filter(x => x.m);
  $('#weekMeals').innerHTML = meals.length
    ? meals.map(x => `<li><b>${DAY_NAMES[x.d.getDay()].slice(0, 3)}</b> ${esc(x.m.name)} <span class="hint-inline">× ${x.n.people}</span></li>`).join('')
    : `<li class="empty">No meals planned for this week yet. <a href="index.html?w=${shopKey}">Plan the week</a>.</li>`;

  // Extras typed in by hand
  const extras = plan.extras.map(x => ({ key: 'extra|' + x, name: x, qty: null, unit: '', extra: true }));

  const shopGroups = groups.filter(g => !CUPBOARD_AISLES.includes(g.aisle));
  const cupGroups = groups.filter(g => CUPBOARD_AISLES.includes(g.aisle));

  const section = (title, items, cls = '') => `
    <section class="shop-group ${cls}">
      <h3>${esc(title.replace(/ \(check the cupboard\)/i, ''))} <span class="count">${items.length}</span></h3>
      <ul class="shop-list">${items.map(i => itemRow(i, plan)).join('')}</ul>
    </section>`;

  let html = '';
  if (extras.length) html += section('Extra items', extras);
  html += shopGroups.map(g => section(g.title, g.items)).join('');
  $('#shopList').innerHTML = html || '<p class="empty">Nothing to buy yet.</p>';
  $('#cupList').innerHTML = cupGroups.map(g => section(g.title, g.items, 'cupboard')).join('') || '<p class="empty">Nothing needed from the cupboard.</p>';

  const all = [...extras, ...groups.flatMap(g => g.items)];
  const done = all.filter(i => plan.checked[i.key]).length;
  $('#progress').textContent = all.length ? `${done} of ${all.length} ticked` : '';
  $('#cupCount').textContent = cupGroups.reduce((s, g) => s + g.items.length, 0);
}

function listAsText() {
  const plan = getPlan(shopKey);
  const groups = buildShopping(shopKey);
  const lines = [`Shopping list: ${weekLabel(shopKey)}`, ''];
  if (plan.extras.length) {
    lines.push('EXTRA ITEMS');
    plan.extras.forEach(x => { if (!plan.checked['extra|' + x]) lines.push(`- ${x}`); });
    lines.push('');
  }
  groups.forEach(g => {
    const items = g.items.filter(i => !plan.checked[i.key]);
    if (!items.length) return;
    lines.push(g.title.toUpperCase());
    items.forEach(i => lines.push(`- ${i.name}: ${fmtQty(i.qty, i.unit)}`));
    lines.push('');
  });
  return lines.join('\n').trim();
}

document.addEventListener('change', e => {
  const t = e.target;
  if (t.dataset.key) {
    const plan = getPlan(shopKey);
    if (t.checked) plan.checked[t.dataset.key] = true;
    else delete plan.checked[t.dataset.key];
    saveState();
    drawShopping();
  } else if (t.id === 'hideDone') {
    App.state.settings.hideTicked = t.checked;
    saveState();
    drawShopping();
  }
});

document.addEventListener('click', e => {
  const b = e.target.closest('[data-action]');
  if (!b) return;
  const plan = getPlan(shopKey);
  switch (b.dataset.action) {
    case 'prev': setWeekKey(shiftWeek(shopKey, -1)); break;
    case 'next': setWeekKey(shiftWeek(shopKey, 1)); break;
    case 'now': setWeekKey(thisWeekKey()); break;
    case 'untick':
      plan.checked = {};
      saveState();
      break;
    case 'del-extra': {
      const name = b.dataset.key.replace(/^extra\|/, '');
      plan.extras = plan.extras.filter(x => x !== name);
      delete plan.checked[b.dataset.key];
      saveState();
      break;
    }
    case 'copy': {
      const text = listAsText();
      (navigator.clipboard ? navigator.clipboard.writeText(text) : Promise.reject())
        .then(() => toast('Shopping list copied'))
        .catch(() => { prompt('Copy the list:', text); });
      return;
    }
    case 'share': {
      const text = listAsText();
      if (navigator.share) navigator.share({ title: 'Shopping list', text }).catch(() => {});
      else navigator.clipboard.writeText(text).then(() => toast('Sharing is not available here, so the list was copied'));
      return;
    }
    case 'print': window.print(); return;
    default: return;
  }
  drawShopping();
});

$('#extraForm').addEventListener('submit', e => {
  e.preventDefault();
  const input = $('#extraItem');
  const v = input.value.trim();
  if (!v) return;
  const plan = getPlan(shopKey);
  if (!plan.extras.includes(v)) plan.extras.push(v);
  input.value = '';
  saveState();
  drawShopping();
});

if (!navigator.share) $('[data-action="share"]').hidden = true;
App.onChange = drawShopping;
drawShopping();
