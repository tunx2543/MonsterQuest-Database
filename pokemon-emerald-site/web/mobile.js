(() => {
  const shell = document.querySelector('.shell');
  if (!shell) return;
  const toggle = document.createElement('button');
  toggle.id = 'mobile-controls-toggle';
  toggle.type = 'button';
  toggle.textContent = 'ซ่อนปุ่ม';
  toggle.setAttribute('aria-label', 'ซ่อนหรือแสดงปุ่มควบคุม');
  shell.append(toggle);

  const update = () => {
    const active = document.fullscreenElement === shell;
    shell.classList.remove('controls-hidden');
    toggle.textContent = 'ซ่อนปุ่ม';
    toggle.style.display = active ? 'block' : 'none';
  };
  toggle.addEventListener('click', () => {
    const hidden = shell.classList.toggle('controls-hidden');
    toggle.textContent = hidden ? 'แสดงปุ่ม' : 'ซ่อนปุ่ม';
  });
  document.addEventListener('fullscreenchange', async () => {
    update();
    if (document.fullscreenElement === shell && screen.orientation?.lock) {
      try { await screen.orientation.lock('landscape'); } catch (_) { /* Device/browser may not allow orientation lock. */ }
    } else if (!document.fullscreenElement && screen.orientation?.unlock) {
      try { screen.orientation.unlock(); } catch (_) {}
    }
  });
  update();
})();