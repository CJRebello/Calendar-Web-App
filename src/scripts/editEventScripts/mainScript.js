document.addEventListener('DOMContentLoaded', () => {
  const params = new URLSearchParams(window.location.search);
  const date = params.get('date');
  const eventIdx = parseInt(params.get('event'), 10);

  const allEvents = JSON.parse(localStorage.getItem('events') || '{}');
  const eventsForDay = allEvents[date] || [];
  const event = eventsForDay[eventIdx];

  // Helper to show/hide time inputs
  function updateTimeInputs() {
    const timeType = document.querySelector('input[name="timeType"]:checked').value;
    document.getElementById('startTime').style.display = timeType === 'timeRange' ? '' : 'none';
    document.getElementById('endTime').style.display = timeType === 'timeRange' ? '' : 'none';
    document.getElementById('dueTime').style.display = timeType === 'dueDate' ? '' : 'none';
  }

  // Populate fields if editing
  if (event) {
    document.getElementById('title').value = event.title;
    document.getElementById('description').value = event.description;
    document.getElementById('color').value = event.color || '#007bff';

    // Set time type and values
    if (event.timeType === 'timeRange') {
      document.getElementById('timeRange').checked = true;
      document.getElementById('startTime').value = event.startTime || '';
      document.getElementById('endTime').value = event.endTime || '';
    } else if (event.timeType === 'dueDate') {
      document.getElementById('dueDate').checked = true;
      document.getElementById('dueTime').value = event.dueTime || '';
    } else {
      document.getElementById('allDay').checked = true;
    }
    updateTimeInputs();
  }

  // Listen for time type changes
  document.querySelectorAll('input[name="timeType"]').forEach(radio => {
    radio.addEventListener('change', updateTimeInputs);
  });

  document.getElementById('eventForm').addEventListener('submit', function(e) {
    e.preventDefault();
    event.title = document.getElementById('title').value;
    event.description = document.getElementById('description').value;
    event.color = document.getElementById('color').value;

    // Save time info
    const timeType = document.querySelector('input[name="timeType"]:checked').value;
    event.timeType = timeType;
    if (timeType === 'timeRange') {
      event.startTime = document.getElementById('startTime').value;
      event.endTime = document.getElementById('endTime').value;
      delete event.dueTime;
    } else if (timeType === 'dueDate') {
      event.dueTime = document.getElementById('dueTime').value;
      delete event.startTime;
      delete event.endTime;
    } else {
      delete event.startTime;
      delete event.endTime;
      delete event.dueTime;
    }

    eventsForDay[eventIdx] = event;
    allEvents[date] = eventsForDay;
    localStorage.setItem('events', JSON.stringify(allEvents));
    window.location.href = 'index.html';
  });

  document.getElementById('deleteEventBtn').addEventListener('click', function() {
    if (confirm('Are you sure you want to delete this event?')) {
      eventsForDay.splice(eventIdx, 1); // Remove the event
      if (eventsForDay.length === 0) {
        delete allEvents[date]; // Remove the date key if no events left
      } else {
        allEvents[date] = eventsForDay;
      }
      localStorage.setItem('events', JSON.stringify(allEvents));
      window.location.href = 'index.html';
    }
  });

  // Initialize time inputs on load
  updateTimeInputs();
});