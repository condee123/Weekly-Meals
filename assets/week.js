// ==========================================================================
// Weekly Meals – "This week" page (week.html)
// Pick a meal for each night, or let the random generator do it.
// ==========================================================================

let weekKey = currentWeekKey();

function mealOptions(selectedId) {
  const mine = [...allMeals()].sort((a, b) => a.name.localeCompare(b.name));
  const ideas = ideasForWeek(weekKey);
  const selected = selectedId ? mealById(selectedId) : null;
  // A meal picked earlier that is no longer listed (e.g. an idea from another week) still shows
  const orphan = selected && !mine.includes(selected) && !ideas.includes(selected) ? selected : null;
  const opt = m => `<option value="${esc(m.id)}"${m.id === selectedId ? ' selected' : ''}>${esc(m.name)}</option>`;
  return `<option value=""${!selectedId ? ' selected' : ''}>— No meal planned (eating out, leftovers…) —</option>`
    + `<optgroup label="Our meals">${mine.map(opt).join('')}</optgroup>`
    + (ideas.length ? `<optgroup label="New ideas this week">${ideas.map(opt).join('')}</optgroup>` : '')
    + (orphan ? `<optgroup label="Chosen earlier">${opt(orphan)}</optgroup>` : '');
}

function drawWeek() {
  weekKey = currentWeekKey();
  const plan = getPlan(weekKey);
  const includeIdeas = !!App.state.settings.randomIncludesIdeas;
  const start = parseISO(weekKey);
  const today = isoDate(new Date());

  $('#noMeals').hidden = allMeals().length > 0;
  $('#weekTitle').textContent = weekLabel(weekKey);
  $('#weekSub').textContent = weekKey === thisWeekKey() ? 'This week' : (weekKey > thisWeekKey() ? 'A future week' : 'A past week');
  $('#incIdeas').checked = includeIdeas;

  $('#nights').innerHTML = plan.nights.map((n, i) => {
    const d = addDays(start, i);
    const meal = n.mealId ? mealById(n.mealId) : null;
    const isToday = isoDate(d) === today;
    const tags = meal ? (meal.tags || []).slice(0, 3).map(t => `<span class="pill">${esc(t)}</span>`).join('') : '';
    const src = meal && mealSourceText(meal) ? `<span class="pill pill--src">${esc(mealSourceText(meal))}</span>` : '';
    return `
      <article class="night${isToday ? ' night--today' : ''}${n.locked ? ' night--locked' : ''}${meal ? '' : ' night--empty'}" data-i="${i}">
        <div class="night-day">
          <strong>${DAY_NAMES[d.getDay()]}</strong>
          <span>${prettyDate(d)}${isToday ? ' · today' : ''}</span>
        </div>
        <div class="night-meal">
          <label class="sr-only" for="meal${i}">Meal for ${DAY_NAMES[d.getDay()]}</label>
          <select id="meal${i}" data-action="pick" data-i="${i}">${mealOptions(n.mealId)}</select>
          <div class="night-tags">${src}${tags}${meal && meal.link ? `<a class="pill pill--link" href="${esc(meal.link)}" target="_blank" rel="noopener">Recipe ↗</a>` : ''}${meal && meal.notes ? `<span class="hint">${esc(meal.notes)}</span>` : ''}</div>
        </div>
        <div class="night-people" aria-label="Number of people">
          <button type="button" class="ghost small" data-action="less" data-i="${i}" aria-label="One fewer person">−</button>
          <span class="people-n"><b>${n.people}</b> ${n.people === 1 ? 'person' : 'people'}</span>
          <button type="button" class="ghost small" data-action="more" data-i="${i}" aria-label="One more person">+</button>
        </div>
        <div class="night-tools">
          <button type="button" class="ghost small" data-action="roll" data-i="${i}" title="Pick a random meal for this night"${n.locked ? ' disabled' : ''}>🎲 Random</button>
          <button type="button" class="ghost small${n.locked ? ' on' : ''}" data-action="lock" data-i="${i}" aria-pressed="${n.locked}" title="A locked night is kept when you randomise the week">${n.locked ? '🔒 Kept' : '🔓 Keep'}</button>
        </div>
      </article>`;
  }).join('');

  const planned = plan.nights.filter(n => n.mealId).length;
  const portions = plan.nights.reduce((s, n) => s + (n.mealId ? n.people : 0), 0);
  $('#summary').innerHTML = planned
    ? `<b>${planned}</b> of 7 nights planned · <b>${portions}</b> portions in total`
    : 'Nothing planned yet. Pick meals below or press <b>Random week</b>.';
  $('#toShop').href = `shopping.html?w=${weekKey}`;
  $('#toShop').classList.toggle('disabled', !planned);
}

// ---------- Random picking ----------

function randomPool() {
  const pool = [...allMeals()];
  if (App.state.settings.randomIncludesIdeas) pool.push(...ideasForWeek(weekKey));
  return pool;
}

function mainTag(meal) {
  const proteins = ['beef', 'chicken', 'pork', 'lamb', 'fish', 'veggie'];
  return (meal.tags || []).find(t => proteins.includes(t)) || '';
}

// Pick a meal for night i: not already this week, ideally not last week,
// not the same main ingredient as the night before or after, roasts on the right day.
function pickFor(plan, i, rand = Math.random) {
  const start = parseISO(weekKey);
  const dayName = DAY_NAMES[addDays(start, i).getDay()];
  const used = plan.nights.map((n, j) => (j !== i ? n.mealId : null)).filter(Boolean);
  const lastWeek = (getPlan(shiftWeek(weekKey, -1), false)?.nights || []).map(n => n.mealId).filter(Boolean);
  const neighbours = [plan.nights[i - 1], plan.nights[i + 1]]
    .map(n => (n && n.mealId ? mainTag(mealById(n.mealId) || {}) : '')).filter(Boolean);

  const pool = randomPool().filter(m => !used.includes(m.id));
  if (!pool.length) return null;

  const scored = pool.map(m => {
    let score = rand() * 3;
    if (lastWeek.includes(m.id)) score -= 4;
    if (neighbours.includes(mainTag(m))) score -= 2;
    const roast = (m.tags || []).includes('roast');
    if (roast && dayName !== 'Sunday') score -= 10;
    if (roast && dayName === 'Sunday') score += 3;
    return { m, score };
  }).sort((a, b) => b.score - a.score);
  return scored[0].m.id;
}

function randomise(all) {
  const plan = getPlan(weekKey);
  plan.nights.forEach((n, i) => {
    if (n.locked) return;
    if (all || !n.mealId) n.mealId = null;
  });
  plan.nights.forEach((n, i) => {
    if (n.locked || n.mealId) return;
    n.mealId = pickFor(plan, i);
  });
  saveState();
  drawWeek();
}

// ---------- Events ----------

document.addEventListener('click', e => {
  const b = e.target.closest('[data-action]');
  if (!b || b.tagName === 'SELECT') return;
  const plan = getPlan(weekKey);
  const i = Number(b.dataset.i);
  const n = plan.nights[i];

  switch (b.dataset.action) {
    case 'prev': setWeekKey(shiftWeek(weekKey, -1)); break;
    case 'next': setWeekKey(shiftWeek(weekKey, 1)); break;
    case 'now': setWeekKey(thisWeekKey()); break;
    case 'fill': randomise(false); return;
    case 'all':
      if (plan.nights.some(x => x.mealId && !x.locked) && !confirm('Replace every night that is not kept with a random meal?')) return;
      randomise(true); return;
    case 'clear':
      if (!confirm('Clear the meals for this week? Kept (locked) nights stay.')) return;
      plan.nights.forEach(x => { if (!x.locked) x.mealId = null; });
      break;
    case 'roll': n.mealId = pickFor(plan, i); break;
    case 'lock': n.locked = !n.locked; break;
    case 'less': n.people = Math.max(1, n.people - 1); break;
    case 'more': n.people = Math.min(20, n.people + 1); break;
    case 'everyone': {
      const v = Number($('#allPeople').value);
      if (v >= 1) plan.nights.forEach(x => { x.people = v; });
      break;
    }
    default: return;
  }
  saveState();
  drawWeek();
});

document.addEventListener('change', e => {
  const t = e.target;
  if (t.dataset.action === 'pick') {
    const plan = getPlan(weekKey);
    plan.nights[Number(t.dataset.i)].mealId = t.value || null;
    saveState();
    drawWeek();
  } else if (t.id === 'incIdeas') {
    App.state.settings.randomIncludesIdeas = t.checked;
    saveState();
  } else if (t.id === 'jump' && t.value) {
    setWeekKey(isoDate(weekStartOf(parseISO(t.value))));
    t.value = '';
    drawWeek();
  }
});

App.onChange = drawWeek;
$('#allPeople').value = App.state.settings.defaultPeople;
drawWeek();
