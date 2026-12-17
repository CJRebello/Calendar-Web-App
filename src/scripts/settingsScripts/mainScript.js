const showHolidaysToggle = document.getElementById('showHolidaysToggle');
const holidayFilter = document.getElementById('holidayFilter');
const holidayState = document.getElementById('holidayState');

function updateHolidayStateField() {
  const needsState = showHolidaysToggle.checked && ['local', 'both'].includes(holidayFilter.value);
  document.getElementById('holidayStateGroup').hidden = !needsState;
  holidayState.disabled = !needsState;
}

showHolidaysToggle.addEventListener('change', updateHolidayStateField);
holidayFilter.addEventListener('change', updateHolidayStateField);

window.addEventListener('load', function () {
  const darkMode = localStorage.getItem('darkMode') === 'true';
  document.getElementById('darkModeToggle').checked = darkMode;
  applyDarkMode(darkMode);

  // Load holiday settings
  showHolidaysToggle.checked = localStorage.getItem('showHolidays') === 'true';
  holidayFilter.value = localStorage.getItem('holidayFilter') || 'both';
  holidayState.value = localStorage.getItem('holidayState') || '';
  updateHolidayStateField();
});

document.getElementById('darkModeToggle').addEventListener('change', function (event) {
  applyDarkMode(event.target.checked);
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

document.querySelector('form').addEventListener('submit', function (event) {
  event.preventDefault();

  const topic = document.getElementById('topic').value;
  localStorage.setItem('topic', topic);
  const numResults = document.getElementById('num_results').value;
  localStorage.setItem('num_results', numResults);
  const darkMode = document.getElementById('darkModeToggle').checked;
  localStorage.setItem('darkMode', darkMode);

  // Save holiday settings
  localStorage.setItem('showHolidays', showHolidaysToggle.checked);
  localStorage.setItem('holidayFilter', holidayFilter.value);
  localStorage.setItem('holidayState', holidayState.value);
  clearAllHolidayEvents();
  alert('Settings saved!');
});

function updateSettingsLayout() {
  const isMobile = window.innerWidth <= 800;
  document.querySelectorAll('.desktop-only').forEach(el => {
    if (isMobile) {
      el.parentNode && el.parentNode.removeChild(el);
    }
  });
  document.querySelectorAll('.mobile-only').forEach(el => {
    if (!isMobile) {
      el.parentNode && el.parentNode.removeChild(el);
    }
  });
}
window.addEventListener('DOMContentLoaded', updateSettingsLayout);
window.addEventListener('resize', function () {
  location.reload();
});

document.addEventListener('DOMContentLoaded', function () {
  const clearBtn = document.getElementById('clear-events-btn');
  if (clearBtn) {
    clearBtn.addEventListener('click', function () {
      if (confirm('Are you sure you want to clear all events? This cannot be undone.')) {
        localStorage.removeItem('events');
        localStorage.removeItem('prevBirthday');
        alert('All events have been cleared.');
        location.reload();
      }
    });
  }
});

function clearAllHolidayEvents() {
  let events = JSON.parse(localStorage.getItem('events')) || {};

  for (const date in events) {
    events[date] = events[date].filter(event => event.source !== 'holiday');
  }

  localStorage.setItem('events', JSON.stringify(events));
  console.log("All holiday events cleared.");
}
