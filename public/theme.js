// SPDX-License-Identifier: GPL-3.0-or-later
// Runs before the first paint, so a saved theme never flashes.
(() => {
  const root = document.documentElement;
  root.classList.add('js');
  try {
    const theme = localStorage.getItem('theme');
    if (theme === 'light' || theme === 'dark') root.dataset.theme = theme;
  } catch {
    // Without storage the site follows the device setting.
  }
})();
