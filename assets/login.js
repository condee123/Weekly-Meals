// ==========================================================================
// Weekly Meals – sign-in page (index.html)
// Choose a name and password, or create a new user. Each user's meals,
// plans and shopping list live in their own Firestore document.
// ==========================================================================

const NEW_USER = '__new__';
let users = [];        // [{ uid, name, login }]
let busy = false;

function say(text, isError = false) {
  const m = $('#message');
  m.textContent = text;
  m.classList.toggle('note--error', isError);
}

function friendlyError(err) {
  const code = (err && err.code) || '';
  if (/wrong-password|invalid-credential|invalid-login|user-not-found/.test(code)) return 'That password is not right. Try again.';
  if (/too-many-requests/.test(code)) return 'Too many tries. Wait a few minutes and try again.';
  if (/email-already-in-use/.test(code)) return 'That name is already taken. Choose it from the list instead, or pick another name.';
  if (/weak-password/.test(code)) return 'The password needs at least 6 characters.';
  if (/network/.test(code)) return 'No connection. Check your signal and try again.';
  if (/operation-not-allowed/.test(code)) return 'Email/Password sign-in is turned off in the Firebase console (Security > Authentication > Sign-in method).';
  if (/permission-denied/.test(code)) return 'The database refused the request. Publish firestore.rules in the Firebase console.';
  return 'Something went wrong: ' + (err && (err.message || code) || 'unknown error');
}

function setBusy(on) {
  busy = on;
  ['#signInBtn', '#newUserBtn'].forEach(s => { if ($(s)) $(s).disabled = on; });
}

// ---------- Name list ----------

function drawNames(selectName) {
  const sel = $('#who');
  const last = selectName || localStorage.getItem('wm.lastName') || '';
  sel.innerHTML = '<option value="">Choose your name…</option>'
    + users.map(u => `<option value="${esc(u.uid)}"${u.name === last ? ' selected' : ''}>${esc(u.name)}</option>`).join('')
    + `<option value="${NEW_USER}">＋ New user…</option>`;
}

function loadNames(db) {
  return db.collection('userList').get().then(snap => {
    users = snap.docs.map(d => ({ uid: d.id, ...d.data() })).sort((a, b) => a.name.localeCompare(b.name));
    drawNames();
  }).catch(err => {
    users = [];
    drawNames();
    say(friendlyError(err), true);
  });
}

function showNewUser(on) {
  $('#signInForm').hidden = on;
  $('#newUserForm').hidden = !on;
  say('');
  if (on) $('#newName').focus();
  else drawNames();
}

// ---------- After signing in ----------

// Data saved on this device by versions 1 and 2, before there were user logins
function legacyData() {
  if (localStorage.getItem('wm.legacyImported')) return null;
  try {
    const s = JSON.parse(localStorage.getItem(LEGACY_KEY));
    return s && Array.isArray(s.meals) ? s : null;
  } catch (e) { return null; }
}

function openUser(db, uid, name) {
  say('Loading your meals…');
  const ref = db.collection('mealData').doc(uid);
  return ref.get().then(snap => {
    if (snap.exists && snap.data().data) return JSON.parse(snap.data().data);

    // First time for this user: start empty, or bring in what this device had before logins
    let state = freshState();
    const legacy = legacyData();
    if (legacy && confirm(`This device has ${legacy.meals.length} meals and ${Object.keys(legacy.plans || {}).length} planned weeks from before user logins.\n\nCopy them into ${name}'s account?`)) {
      state = tidyState(legacy);
      localStorage.setItem('wm.legacyImported', '1');
    }
    state.updatedAt = Date.now();
    return ref.set({ data: JSON.stringify(state), updatedAt: state.updatedAt }).then(() => state);
  }).then(state => {
    localStorage.setItem('wm.lastName', name);
    rememberUser(uid, name, state);
    location.href = state.meals.length ? 'week.html' : 'meals.html?setup=1';
  });
}

// ---------- Start ----------

const db = initFirebase();

if (!db) {
  $('#signInForm').hidden = true;
  $('#localOnly').hidden = false;
} else {
  let first = true;
  firebase.auth().onAuthStateChanged(user => {
    if (!first) return;
    first = false;
    if (user && user.uid === currentUid() && readCache(user.uid)) {
      location.replace('week.html');            // already signed in on this device
      return;
    }
    if (user) firebase.auth().signOut();          // half-finished sign-in: start clean
    loadNames(db);
  });
}

$('#who').addEventListener('change', e => {
  if (e.target.value === NEW_USER) showNewUser(true);
  else $('#pw').focus();
});

$('#signInForm').addEventListener('submit', e => {
  e.preventDefault();
  if (busy) return;
  const user = users.find(u => u.uid === $('#who').value);
  if (!user) { say('Choose your name first.', true); return; }
  setBusy(true);
  say('Signing in…');
  firebase.auth().signInWithEmailAndPassword(user.login || usernameToEmail(user.name), $('#pw').value)
    .then(cred => openUser(db, cred.user.uid, user.name))
    .catch(err => { say(friendlyError(err), true); setBusy(false); });
});

$('#newUserForm').addEventListener('submit', e => {
  e.preventDefault();
  if (busy) return;
  const name = $('#newName').value.trim().replace(/\s+/g, ' ');
  const pw = $('#newPw').value;
  if (!name) { say('Type your name.', true); return; }
  if (users.some(u => u.name.toLowerCase() === name.toLowerCase())) { say('That name is already in the list. Go back and choose it.', true); return; }
  if (pw.length < 6) { say('The password needs at least 6 characters.', true); return; }
  if (pw !== $('#newPw2').value) { say('The two passwords are different.', true); return; }

  setBusy(true);
  say('Creating your account…');
  const login = usernameToEmail(name);
  firebase.auth().createUserWithEmailAndPassword(login, pw)
    .then(cred => db.collection('userList').doc(cred.user.uid)
      .set({ name, login, createdAt: Date.now() })
      .then(() => openUser(db, cred.user.uid, name)))
    .catch(err => { say(friendlyError(err), true); setBusy(false); });
});

document.addEventListener('click', e => {
  const b = e.target.closest('[data-action]');
  if (!b) return;
  if (b.dataset.action === 'cancel-new') showNewUser(false);
  if (b.dataset.action === 'local') {
    const state = readCache(LOCAL_UID) || legacyData() || freshState();
    rememberUser(LOCAL_UID, 'This device', state);
    location.href = state.meals.length ? 'week.html' : 'meals.html?setup=1';
  }
});
