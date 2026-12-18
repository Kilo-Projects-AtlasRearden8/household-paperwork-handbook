// Yearly Purge checklist persistence
(function () {
  const form = document.getElementById('purge-checklist');
  const msg = document.getElementById('checklist-msg');
  const resetBtn = document.getElementById('reset-checklist');
  if (!form) return;

  const inputs = form.querySelectorAll('input[type="checkbox"]');

  function save() {
    const state = {};
    inputs.forEach((input) => {
      state[input.value] = input.checked;
    });
    try {
      localStorage.setItem('hp-purge-checklist', JSON.stringify(state));
    } catch (e) {
      // Storage unavailable; ignore.
    }
    updateMessage();
  }

  function load() {
    try {
      const raw = localStorage.getItem('hp-purge-checklist');
      if (!raw) return;
      const state = JSON.parse(raw);
      inputs.forEach((input) => {
        if (state[input.value] !== undefined) {
          input.checked = !!state[input.value];
        }
      });
    } catch (e) {
      // Ignore malformed storage.
    }
    updateMessage();
  }

  function updateMessage() {
    const total = inputs.length;
    const done = Array.from(inputs).filter((i) => i.checked).length;
    msg.textContent = done === total ? 'All done — great job.' : done + ' of ' + total + ' complete.';
  }

  form.addEventListener('change', save);
  resetBtn.addEventListener('click', () => {
    inputs.forEach((input) => { input.checked = false; });
    save();
  });

  load();
})();
