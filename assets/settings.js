// ==========================================================================
// Weekly Meals – settings (settings.html)
// Week start day, default people, sharing between phones, backups.
// ==========================================================================

function drawSettings() {
  const s = App.state.settings;
  $('#startDay').innerHTML = DAY_NAMES.map((d, i) => `<option value="${i}"${Number(s.startDay) === i ? ' selected' : ''}>${d}</option>`).join('');
  $('#defaultPeople').value = s.defaultPeople;

  // Sync card
  const on = cloudEnabled();
  $('#syncOff').hidden = on;
  $('#syncOn').hidden = !on;
  if (on) {
    const user = App.cloud.user;
    $('#signInForm').hidden = !!user;
    $('#signedIn').hidden = !user;
    if (user) $('#whoami').textContent = user.email;
  }
}

$('#prefsForm').addEventListener('submit', e => {
  e.preventDefault();
  const s = App.state.settings;
  const newStart = Number($('#startDay').value);
  if (newStart !== Number(s.startDay)
      && Object.keys(App.state.plans).length
      && !confirm('Weeks you have already planned stay on their old start day. New weeks will start on ' + DAY_NAMES[newStart] + '. Carry on?')) return;
  s.startDay = newStart;
  s.defaultPeople = Math.min(20, Math.max(1, Number($('#defaultPeople').value) || 4));
  sessionStorage.removeItem('wm.week');
  saveState();
  toast('Settings saved');
  drawSettings();
});

// ---------- Sharing between phones (Firebase) ----------

const signInForm = $('#signInForm');
if (signInForm) {
  signInForm.addEventListener('submit', e => {
    e.preventDefault();
    $('#syncMsg').textContent = 'Signing in…';
    firebase.auth().signInWithEmailAndPassword($('#email').value.trim(), $('#pw').value)
      .then(() => { $('#syncMsg').textContent = ''; $('#pw').value = ''; toast('Signed in: your meals now sync'); drawSettings(); })
      .catch(err => { $('#syncMsg').textContent = 'Could not sign in: ' + (err.code || err.message).replace('auth/', '').replace(/-/g, ' '); });
  });
}

// ---------- Backups ----------

function downloadBackup() {
  const blob = new Blob([JSON.stringify(App.state, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `weekly-meals-backup-${isoDate(new Date())}.json`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

$('#restoreFile').addEventListener('change', e => {
  const file = e.target.files[0];
  if (!file) return;
  file.text().then(text => {
    const data = JSON.parse(text);
    if (!data || !Array.isArray(data.meals) || !data.plans) throw new Error('not a backup');
    if (!confirm(`Replace everything here with the backup "${file.name}"?`)) return;
    App.state = tidyState(data);
    saveState();
    toast('Backup restored');
    drawSettings();
  }).catch(() => alert('That file is not a Weekly Meals backup.'))
    .finally(() => { e.target.value = ''; });
});

document.addEventListener('click', e => {
  const b = e.target.closest('[data-action]');
  if (!b) return;
  switch (b.dataset.action) {
    case 'sign-out':
      firebase.auth().signOut().then(() => { toast('Signed out: saving on this device only'); drawSettings(); });
      break;
    case 'backup': downloadBackup(); break;
    case 'reset':
      if (prompt('This deletes every planned week and puts the meal list back to how it started. Type RESET to carry on.') !== 'RESET') return;
      App.state = freshState();
      sessionStorage.removeItem('wm.week');
      saveState();
      toast('Everything has been reset');
      drawSettings();
      break;
    default: break;
  }
});

App.onChange = drawSettings;
drawSettings();
if (cloudEnabled()) firebase.auth().onAuthStateChanged(() => drawSettings());
