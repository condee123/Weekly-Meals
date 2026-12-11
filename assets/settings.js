// ==========================================================================
// Weekly Meals – settings (settings.html)
// Week start day, default people, account (password, sign out), backups.
// ==========================================================================

function drawSettings() {
  const s = App.state.settings;
  $('#startDay').innerHTML = DAY_NAMES.map((d, i) => `<option value="${i}"${Number(s.startDay) === i ? ' selected' : ''}>${d}</option>`).join('');
  $('#defaultPeople').value = s.defaultPeople;

  // Account card
  $('#whoami').textContent = currentName();
  $('#pwBox').hidden = !cloudEnabled() || currentUid() === LOCAL_UID;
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

// ---------- Change password ----------

$('#pwForm').addEventListener('submit', e => {
  e.preventDefault();
  const msg = $('#pwMsg');
  const user = firebase.auth().currentUser;
  if (!user) { msg.textContent = 'Still connecting, try again in a moment.'; return; }
  msg.textContent = 'Changing…';
  const cred = firebase.auth.EmailAuthProvider.credential(user.email, $('#curPw').value);
  user.reauthenticateWithCredential(cred)
    .then(() => user.updatePassword($('#newPw').value))
    .then(() => { msg.textContent = 'Password changed.'; e.target.reset(); })
    .catch(err => {
      const c = err.code || '';
      msg.textContent = /wrong-password|invalid-credential/.test(c) ? 'The current password is not right.'
        : /weak-password/.test(c) ? 'The new password needs at least 6 characters.'
        : 'Could not change it: ' + (err.message || c);
    });
});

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
    case 'sign-out': signOut(); break;
    case 'backup': downloadBackup(); break;
    case 'reset':
      if (prompt('This deletes all of your planned weeks and empties your meal list. Type RESET to carry on.') !== 'RESET') return;
      App.state = freshState();
      sessionStorage.removeItem('wm.week');
      saveState();
      flushCloud().finally(() => { location.href = 'meals.html?setup=1'; });
      break;
    default: break;
  }
});

App.onChange = drawSettings;
drawSettings();
