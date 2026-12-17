window.addEventListener('load', function () {
    const darkMode = localStorage.getItem('darkMode') === 'true';
    updateLogo(darkMode);
  });
  
  function updateLogo(isDark) {
    const logo = document.getElementById('logo');
    if (isDark) {
      logo.src = 'images/force-pushers-dark.png';
    } else {
      logo.src = 'images/force-pushers.png';
    }
  }