window.addEventListener('load', function () {
    const darkMode = localStorage.getItem('darkMode') === 'true';
    applyDarkMode(darkMode);
});

function applyDarkMode(isDark) {
    if (isDark) {
        document.body.classList.add('bg-dark');
        document.body.classList.add('text-light');
    } else {
        document.body.classList.remove('bg-dark');
        document.body.classList.remove('text-light');
    }
}