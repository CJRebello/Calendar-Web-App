window.addEventListener('load', function () {
    const darkMode = localStorage.getItem('darkMode') === 'true';
    applyDarkMode(darkMode);
  });

  function applyDarkMode(isDark) {
    if (isDark) {
      document.body.classList.add('bg-dark');
      document.body.classList.add('text-light');
      document.querySelector('.calendar-table').classList.add('table-dark');
      document.querySelectorAll('.panel').forEach(panel => {
        panel.classList.add('text-light');
      });
      document.querySelector('.calendar-header').classList.add('text-light');
    } else {
      document.body.classList.remove('bg-dark');
      document.body.classList.remove('text-light');
      document.querySelector('.calendar-table').classList.remove('table-dark');
      document.querySelectorAll('.panel').forEach(panel => {
        panel.classList.remove('text-light');
      });
      document.querySelector('.calendar-header').classList.remove('text-light');
    }
  }