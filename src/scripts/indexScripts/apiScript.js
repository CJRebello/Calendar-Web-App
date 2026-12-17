const num_results = localStorage.getItem('num_results') || 1;
const container = document.getElementById('events-container');

function fetchEvents() {
    fetch('events.json')
    .then(res => res.json())
    .then(data => {
        // Hardcoded values for testing (April 3rd)
        const key = '4-3';
        const events = data[key];

        if (events && events.length > 0) {
            displayEvents(events);
        } else {
            container.innerHTML = '<li>No events found for today.</li>';
        }
    })
    .catch(err => {
        console.error('Failed to load events.json:', err);
        container.innerHTML = '<li>Error loading events.</li>';
    });
}

function displayEvents(events) {
    const container = document.getElementById('events-container');
    container.innerHTML = '';

    events.slice(0, num_results).forEach(event => {
        const li = document.createElement('li');
        li.innerHTML = `
            <div class="history-event-title">${event.year} - ${event.event}</div>
        `;
        container.appendChild(li);
    });
}

fetchEvents();