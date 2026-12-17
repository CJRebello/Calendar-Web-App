document.addEventListener('DOMContentLoaded', () => {
  const params = new URLSearchParams(window.location.search);
  const date = params.get('date');
  const eventIdx = parseInt(params.get('event'), 10);

  const allEvents = JSON.parse(localStorage.getItem('events') || '{}');
  const eventsForDay = allEvents[date] || [];
  const event = eventsForDay[eventIdx];

  // Helper to format date as MM/DD/YYYY
  function formatDate(dateStr) {
    if (!dateStr) return '';
    const [year, month, day] = dateStr.split('-');
    return `${month}/${day}/${year}`;
  }

  // Helper to format time as 12-hour with AM/PM
  function formatTime12h(timeStr) {
    if (!timeStr) return '';
    const [hour, minute] = timeStr.split(':');
    let h = parseInt(hour, 10);
    const ampm = h >= 12 ? 'PM' : 'AM';
    h = h % 12;
    if (h === 0) h = 12;
    return `${h}:${minute} ${ampm}`;
  }

  if (event) {
    document.getElementById('dateTitle').textContent = `View Event for ${date}`;
    document.getElementById('title').value = event.title || '';
    document.getElementById('description').value = event.description || '';
    document.getElementById('color').value = event.color || '#007bff';

    // Show only the selected time type and its value
    let timeDisplay = '';
    if (event.timeType === 'timeRange') {
      // Support multi-day range
      if (event.startDate && event.endDate) {
        timeDisplay = `Time Range: ${formatDate(event.startDate)} ${formatTime12h(event.startTime)} - ${formatDate(event.endDate)} ${formatTime12h(event.endTime)}`;
      } else {
        // fallback for old events
        timeDisplay = `Time Range: ${formatTime12h(event.startTime)} - ${formatTime12h(event.endTime)}`;
      }
    } else if (event.timeType === 'dueDate') {
      timeDisplay = `Due Date: ${formatTime12h(event.dueTime)}`;
    } else {
      timeDisplay = 'All Day';
    }
    document.getElementById('timeDisplay').textContent = timeDisplay;

    document.getElementById('editEventBtn').onclick = () => {
      window.location.href = `editEvent.html?date=${date}&event=${eventIdx}`;
    };
  } else {
    document.getElementById('dateTitle').textContent = 'Event not found.';
    document.getElementById('eventForm').style.display = 'none';
  }
});