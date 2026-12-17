window.addEventListener('load', function () {
    const darkMode = localStorage.getItem('darkMode') === 'true';
    applyDarkMode(darkMode);
});