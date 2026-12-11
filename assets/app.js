// ==========================================================================
// Weekly Meals – shared code used by every page
// (saving, optional Firebase sync, week dates, quantities, shopping list,
//  weekly ideas, navigation and footer)
// ==========================================================================

const APP_VERSION = '2';
const STORE_KEY = 'weeklyMeals.v1';
const DAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const UNITS = ['', 'g', 'ml', 'tbsp', 'tsp', 'clove', 'tin', 'jar', 'pack', 'cube', 'bunch', 'thumb'];
const IDEAS_PER_WEEK = 6;

const App = {
  state: null,
  onChange: null,          // each page sets this to redraw when data changes (e.g. from another phone)
  cloud: { ready: false, user: null, ref: null, pushTimer: null, lastPushed: 0 },
};

// ---------- Small helpers ----------

function esc(s) {
  return String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function $(sel, root = document) { return root.querySelector(sel); }

function slug(s) {
  return String(s).toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'meal';
}

function clone(o) { return JSON.parse(JSON.stringify(o)); }

// ---------- Dates (local time, no time-zone surprises) ----------

function isoDate(d) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function parseISO(s) {
  const [y, m, d] = s.split('-').map(Number);
  return new Date(y, m - 1, d);
}

function addDays(d, n) {
  const x = new Date(d);
  x.setDate(x.getDate() + n);
  return x;
}

function weekStartOf(date) {
  const start = Number(App.state.settings.startDay);
  const d = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  return addDays(d, -((d.getDay() - start + 7) % 7));
}

function thisWeekKey() { return isoDate(weekStartOf(new Date())); }

function prettyDate(d) { return `${d.getDate()} ${MONTHS[d.getMonth()]}`; }

function weekLabel(key) {
  const s = parseISO(key);
  const e = addDays(s, 6);
  return `${DAY_NAMES[s.getDay()].slice(0, 3)} ${prettyDate(s)} – ${DAY_NAMES[e.getDay()].slice(0, 3)} ${prettyDate(e)} ${e.getFullYear()}`;
}

// The week being looked at is shared between pages (?w=YYYY-MM-DD or the last one viewed)
function currentWeekKey() {
  const fromUrl = new URLSearchParams(location.search).get('w');
  let key = fromUrl || sessionStorage.getItem('wm.week') || thisWeekKey();
  key = isoDate(weekStartOf(parseISO(key)));   // snap to the start day if it changed
  sessionStorage.setItem('wm.week', key);
  return key;
}

function setWeekKey(key) {
  sessionStorage.setItem('wm.week', key);
  const url = new URL(location.href);
  url.searchParams.set('w', key);
  history.replaceState(null, '', url);
}

function shiftWeek(key, weeks) { return isoDate(addDays(parseISO(key), weeks * 7)); }

// ---------- Saving ----------

function freshState() {
  return {
    settings: { startDay: 1, defaultPeople: 4 },
    meals: clone(MY_MEALS),
    plans: {},
    ideas: {},
    dismissed: [],
    updatedAt: Date.now(),
  };
}

function loadState() {
  let s = null;
  try { s = JSON.parse(localStorage.getItem(STORE_KEY)); } catch (e) { s = null; }
  App.state = tidyState(s || freshState());
}

function tidyState(s) {
  const base = freshState();
  s.settings = Object.assign(base.settings, s.settings || {});
  s.meals = Array.isArray(s.meals) ? s.meals : base.meals;
  s.plans = s.plans || {};
  s.ideas = s.ideas || {};
  s.dismissed = s.dismissed || [];
  s.updatedAt = s.updatedAt || Date.now();
  return s;
}

function saveState() {
  App.state.updatedAt = Date.now();
  try { localStorage.setItem(STORE_KEY, JSON.stringify(App.state)); } catch (e) { /* storage full or blocked */ }
  queueCloudPush();
}

// ---------- Optional Firebase sync (see README) ----------

function cloudEnabled() {
  return typeof firebaseConfig === 'object' && firebaseConfig && firebaseConfig.apiKey && typeof firebase !== 'undefined';
}

function startCloud() {
  if (!cloudEnabled()) return;
  if (!firebase.apps.length) firebase.initializeApp(firebaseConfig);
  const db = firebase.firestore();
  try { db.settings({ experimentalForceLongPolling: true }); } catch (e) { /* already set */ }
  App.cloud.ready = true;

  firebase.auth().onAuthStateChanged(user => {
    App.cloud.user = user;
    if (App.cloud.unsub) { App.cloud.unsub(); App.cloud.unsub = null; }
    setSyncBadge();
    if (!user) return;

    App.cloud.ref = db.collection('households').doc(user.uid);
    App.cloud.unsub = App.cloud.ref.onSnapshot(snap => {
      const remote = snap.exists ? snap.data() : null;
      if (!remote || !remote.data) { pushToCloud(); return; }          // first phone: upload what is here
      if (remote.updatedAt === App.cloud.lastPushed) return;           // our own save coming back
      if (remote.updatedAt > App.state.updatedAt) {
        try {
          App.state = tidyState(JSON.parse(remote.data));
          localStorage.setItem(STORE_KEY, JSON.stringify(App.state));
          if (App.onChange) App.onChange();
        } catch (e) { console.error(e); }
      } else if (remote.updatedAt < App.state.updatedAt) {
        pushToCloud();
      }
      setSyncBadge('Synced');
    }, err => { console.error(err); setSyncBadge('Sync error'); });
  });
}

function queueCloudPush() {
  if (!App.cloud.user) return;
  clearTimeout(App.cloud.pushTimer);
  setSyncBadge('Saving…');
  App.cloud.pushTimer = setTimeout(pushToCloud, 800);
}

function pushToCloud() {
  if (!App.cloud.ref) return;
  App.cloud.lastPushed = App.state.updatedAt;
  App.cloud.ref.set({ data: JSON.stringify(App.state), updatedAt: App.state.updatedAt })
    .then(() => setSyncBadge('Synced'))
    .catch(err => { console.error(err); setSyncBadge('Sync error'); });
}

function setSyncBadge(text) {
  const el = $('#syncBadge');
  if (!el) return;
  if (!cloudEnabled()) { el.textContent = 'Saved on this device'; return; }
  if (!App.cloud.user) { el.innerHTML = '<a href="settings.html">Not syncing</a>'; return; }
  el.textContent = text || 'Synced';
}

// ---------- Meals ----------

function allMeals() { return App.state.meals; }

function mealById(id) {
  return App.state.meals.find(m => m.id === id) || IDEAS_POOL.find(m => m.id === id) || null;
}

function inLibrary(id) { return App.state.meals.some(m => m.id === id); }

function uniqueMealId(name) {
  const base = slug(name);
  let id = base, n = 2;
  while (mealById(id)) id = `${base}-${n++}`;
  return id;
}

function mealSourceText(m) {
  if (!m.source) return '';
  return m.source === 'Idea' ? 'New idea' : m.source;
}

// ---------- Weekly plans ----------

function getPlan(key, create = true) {
  let p = App.state.plans[key];
  if (!p && create) {
    p = {
      nights: Array.from({ length: 7 }, () => ({ mealId: null, people: Number(App.state.settings.defaultPeople), locked: false })),
      extras: [],
      checked: {},
    };
    App.state.plans[key] = p;
  }
  return p;
}

function timesChosen() {
  const counts = {};
  Object.values(App.state.plans).forEach(p => p.nights.forEach(n => { if (n.mealId) counts[n.mealId] = (counts[n.mealId] || 0) + 1; }));
  return counts;
}

// ---------- Quantities and the shopping list ----------

const COUNT_UNITS = ['', 'tin', 'jar', 'pack', 'cube', 'bunch', 'thumb', 'clove'];

function roundUp(qty, unit) {
  if (unit === 'g' || unit === 'ml') {
    const step = qty < 100 ? 5 : 10;
    return Math.ceil(qty / step - 1e-9) * step;
  }
  if (unit === 'tbsp' || unit === 'tsp') return Math.ceil(qty * 2 - 1e-9) / 2;
  return Math.ceil(qty - 1e-9);
}

function plural(word, n) {
  if (n === 1 || !word) return word;
  if (word === 'bunch') return 'bunches';
  return word + 's';
}

function fmtNum(n) { return Number.isInteger(n) ? String(n) : String(Math.round(n * 10) / 10); }

function fmtQty(qty, unit) {
  if (unit === 'g' && qty >= 1000) return `${fmtNum(qty / 1000)} kg`;
  if (unit === 'ml' && qty >= 1000) return `${fmtNum(qty / 1000)} litres`;
  if (unit === 'g' || unit === 'ml' || unit === 'tbsp' || unit === 'tsp') return `${fmtNum(qty)} ${unit}`;
  if (unit === 'clove') return `${fmtNum(qty)} ${plural('clove', qty)} (about ${Math.max(1, Math.ceil(qty / 10))} ${plural('bulb', Math.max(1, Math.ceil(qty / 10)))})`;
  if (!unit) return `${fmtNum(qty)}`;
  return `${fmtNum(qty)} ${plural(unit, qty)}`;
}

// Ingredients for one meal scaled to a number of people (not rounded)
function scaledIngredients(meal, people) {
  const factor = people / (Number(meal.serves) || 4);
  return meal.ingredients.map(([name, qty, unit, aisle]) => ({ name, qty: Number(qty) * factor, unit, aisle }));
}

// Matching key for an ingredient: case-insensitive, and for things bought by
// the each, "Onions" matches "Onion" and "Carrots" matches "Carrot"
function itemKey(name, unit) {
  const n = name.trim().toLowerCase().replace(/\s+/g, ' ');
  return unit === '' ? n.replace(/(es|s)$/, m => (/(tomato|potato)es$/.test(n) ? '' : m === 'es' ? 'e' : '')) : n;
}

// Combined list for a week: [{aisle, items:[{key,name,qty,unit,meals:[]}]}]
function buildShopping(key) {
  const plan = getPlan(key, false);
  const map = new Map();
  if (plan) {
    plan.nights.forEach(night => {
      const meal = night.mealId && mealById(night.mealId);
      if (!meal || !night.people) return;
      scaledIngredients(meal, night.people).forEach(i => {
        const k = `${itemKey(i.name, i.unit)}|${i.unit}`;
        if (!map.has(k)) map.set(k, { key: k, name: i.name.trim(), names: [], qty: 0, unit: i.unit, aisle: i.aisle || 'cupboard', meals: [] });
        const row = map.get(k);
        row.qty += i.qty;
        if (!row.names.includes(i.name.trim())) row.names.push(i.name.trim());
        if (!row.meals.includes(meal.name)) row.meals.push(meal.name);
      });
    });
  }
  const groups = {};
  map.forEach(row => {
    row.qty = roundUp(row.qty, row.unit);
    // "Onion" and "Onions" are one line: show the plural when buying more than one
    const pluralName = row.names.find(n => /s$/i.test(n));
    const singleName = row.names.find(n => !/s$/i.test(n));
    row.name = (row.unit === '' && row.qty > 1 ? pluralName || singleName : singleName || pluralName) || row.name;
    (groups[row.aisle] = groups[row.aisle] || []).push(row);
  });
  return Object.keys(AISLES)
    .filter(a => groups[a])
    .map(a => ({ aisle: a, title: AISLES[a], items: groups[a].sort((x, y) => x.name.localeCompare(y.name)) }));
}

// ---------- New ideas each week ----------

// Simple repeatable random numbers, so a week's ideas stay the same all week
function seededRandom(seedText) {
  let h = 2166136261;
  for (const c of seedText) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); }
  return () => {
    h += 0x6D2B79F5;
    let t = h;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Tag weights from the meals chosen over the last few weeks (recent weeks count more)
function tasteProfile(key, weeksBack = 4) {
  const weights = {};
  for (let w = 0; w <= weeksBack; w++) {
    const plan = getPlan(shiftWeek(key, -w), false);
    if (!plan) continue;
    const factor = w === 0 ? 1 : 1 / w;
    plan.nights.forEach(n => {
      const m = n.mealId && mealById(n.mealId);
      if (m) (m.tags || []).forEach(t => { weights[t] = (weights[t] || 0) + factor; });
    });
  }
  return weights;
}

function topTastes(key, count = 3) {
  return Object.entries(tasteProfile(key)).sort((a, b) => b[1] - a[1]).slice(0, count).map(([t]) => t);
}

function ideaCandidates(exclude = []) {
  return IDEAS_POOL.filter(m => !inLibrary(m.id) && !App.state.dismissed.includes(m.id) && !exclude.includes(m.id));
}

function pickIdeas(key, seed, exclude = []) {
  const weights = tasteProfile(key);
  const rand = seededRandom(seed);
  const hasHistory = Object.keys(weights).length > 0;
  const scored = ideaCandidates(exclude).map(m => {
    const score = (m.tags || []).reduce((s, t) => s + (weights[t] || 0), 0);
    return { id: m.id, score: (hasHistory ? score : 0) + rand() * 2.5 };   // a little randomness keeps it fresh
  }).sort((a, b) => b.score - a.score);
  return scored.slice(0, IDEAS_PER_WEEK).map(s => s.id);
}

// This week's ideas: worked out the first time the week is opened, then kept for the week
function ideasForWeek(key) {
  let entry = App.state.ideas[key];
  const tastes = topTastes(key);
  // Pick again if the ideas were chosen before anything had been planned and there is now something to go on
  if (!entry || (!entry.basis.length && tastes.length && !entry.refreshed)) {
    const lastWeek = App.state.ideas[shiftWeek(key, -1)]?.ids || [];
    let ids = pickIdeas(key, key, lastWeek);       // try not to repeat last week's ideas
    if (ids.length < IDEAS_PER_WEEK) ids = pickIdeas(key, key);
    entry = { ids, basis: tastes };
    App.state.ideas[key] = entry;
    saveState();
  }
  return entry.ids.filter(id => !inLibrary(id) && !App.state.dismissed.includes(id)).map(mealById).filter(Boolean);
}

function ideasBasis(key) { return App.state.ideas[key]?.basis || []; }

function refreshIdeas(key) {
  const shown = App.state.ideas[key]?.ids || [];
  let ids = pickIdeas(key, key + ':' + Date.now(), shown);
  if (!ids.length) ids = pickIdeas(key, key + ':' + Date.now());
  App.state.ideas[key] = { ids, basis: topTastes(key), refreshed: true };
  saveState();
}

function addIdeaToLibrary(id) {
  const idea = IDEAS_POOL.find(m => m.id === id);
  if (!idea || inLibrary(id)) return;
  App.state.meals.push(clone(idea));
  saveState();
}

// ---------- Page frame: navigation and footer ----------

const PAGES = [
  ['index.html', 'This week', 'week'],
  ['shopping.html', 'Shopping list', 'shopping'],
  ['meals.html', 'Our meals', 'meals'],
  ['ideas.html', 'New ideas', 'ideas'],
  ['settings.html', 'Settings', 'settings'],
];

function drawFrame() {
  const page = document.body.dataset.page;
  const nav = $('#nav');
  if (nav) {
    const week = sessionStorage.getItem('wm.week');
    nav.innerHTML = PAGES.map(([href, label, id]) => {
      const link = week && id !== 'settings' ? `${href}?w=${week}` : href;
      return `<a href="${link}"${id === page ? ' aria-current="page"' : ''}>${label}</a>`;
    }).join('') + '<span id="syncBadge" class="sync"></span>';
  }
  document.body.insertAdjacentHTML('beforeend', `<footer class="ver">Version ${APP_VERSION} · Created by Connor Dennison</footer>`);
  setSyncBadge();
}

function toast(text) {
  let el = $('#toast');
  if (!el) {
    el = document.createElement('div');
    el.id = 'toast';
    el.className = 'toast';
    el.setAttribute('role', 'status');
    document.body.appendChild(el);
  }
  el.textContent = text;
  el.classList.add('show');
  clearTimeout(el._t);
  el._t = setTimeout(() => el.classList.remove('show'), 2200);
}

// ---------- Start ----------

loadState();
currentWeekKey();
drawFrame();
startCloud();
window.addEventListener('storage', e => {           // another tab on the same device
  if (e.key === STORE_KEY) { loadState(); if (App.onChange) App.onChange(); }
});
