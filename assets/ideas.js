// ==========================================================================
// Weekly Meals – new ideas (ideas.html)
// Each week a fresh set of meals is picked from the ideas list, leaning
// towards the kinds of meals chosen over the last few weeks.
// ==========================================================================

let ideasKey = currentWeekKey();

function drawIdeas() {
  ideasKey = currentWeekKey();
  const ideas = ideasForWeek(ideasKey);
  const tastes = ideasBasis(ideasKey);
  const left = ideaCandidates().length;

  $('#weekTitle').textContent = weekLabel(ideasKey);
  $('#why').innerHTML = tastes.length
    ? `Picked to suit what you have been choosing lately: ${tastes.map(t => `<span class="pill">${esc(t)}</span>`).join(' ')}`
    : 'A mixed selection to start with. Once you have planned some meals, the ideas will follow the kinds of meals you choose.';

  $('#ideaList').innerHTML = ideas.map(m => {
    const matching = (m.tags || []).filter(t => tastes.includes(t));
    return `
      <article class="meal-card idea-card">
        <div class="meal-card-head">
          <h3>${esc(m.name)}</h3>
        </div>
        <div class="night-tags">${(m.tags || []).map(t => `<span class="pill${matching.includes(t) ? ' pill--match' : ''}">${esc(t)}</span>`).join('')}</div>
        <details>
          <summary>${m.ingredients.length} ingredients (serves ${m.serves})</summary>
          <ul class="ing-list">${m.ingredients.map(([n, q, u]) => `<li>${esc(n)} <span class="hint-inline">${esc(fmtQty(q, u))}</span></li>`).join('')}</ul>
        </details>
        <div class="idea-actions">
          <button type="button" data-action="keep" data-id="${esc(m.id)}">＋ Add to our meals</button>
          <button type="button" class="ghost" data-action="nope" data-id="${esc(m.id)}">Not for us</button>
        </div>
      </article>`;
  }).join('') || `<p class="empty">${left ? 'You have dealt with all of this week\'s ideas. Press <b>Show different ideas</b> for more.' : 'You have been through every idea on the list.'}</p>`;

  $('#poolLeft').textContent = `${left} ideas left on the list`;
  $('[data-action="more"]').disabled = !left;
}

document.addEventListener('click', e => {
  const b = e.target.closest('[data-action]');
  if (!b) return;
  const id = b.dataset.id;
  switch (b.dataset.action) {
    case 'prev': setWeekKey(shiftWeek(ideasKey, -1)); break;
    case 'next': setWeekKey(shiftWeek(ideasKey, 1)); break;
    case 'now': setWeekKey(thisWeekKey()); break;
    case 'keep':
      addIdeaToLibrary(id);
      toast(`${mealById(id).name} added to your meals`);
      break;
    case 'nope':
      if (!App.state.dismissed.includes(id)) App.state.dismissed.push(id);
      saveState();
      break;
    case 'more': refreshIdeas(ideasKey); break;
    case 'restore':
      if (!App.state.dismissed.length) { toast('Nothing has been hidden'); return; }
      if (!confirm(`Bring back the ${App.state.dismissed.length} ideas you said "Not for us" to?`)) return;
      App.state.dismissed = [];
      saveState();
      break;
    default: return;
  }
  drawIdeas();
});

App.onChange = drawIdeas;
drawIdeas();
