// Hello Odysseus Plugin — MVP demo
(function () {
  'use strict';

  function init() {
    if (window.odysseus && window.odysseus.setTitle) {
      window.odysseus.setTitle('Odysseus Plugins');
    } else {
      // Fallback if runtime API isn't ready yet
      document.title = 'Odysseus Plugins';
      const meta = document.getElementById('current-meta');
      if (meta) meta.textContent = 'Odysseus Plugins';
    }
    console.log('[io.odysseus.hello] Plugin loaded');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})();
