document.addEventListener('DOMContentLoaded', () => {
  const urlParams = new URLSearchParams(window.location.search);
  const dateParam = urlParams.get('date');
  document.getElementById('dateTitle').textContent = `Add Event for ${dateParam}`;

  const form = document.getElementById('eventForm');
  const timeTypeInputs = document.querySelectorAll('input[name="timeType"]');
  const startDateInput = document.getElementById('startDate');
  const endDateInput = document.getElementById('endDate');
  const startTimeInput = document.getElementById('startTime');
  const endTimeInput = document.getElementById('endTime');
  const dueTimeInput = document.getElementById('dueTime');

  function updateTimeInputs() {
    const selectedTimeType = document.querySelector('input[name="timeType"]:checked').value;
    if (selectedTimeType === 'timeRange') {
      startDateInput.style.display = '';
      endDateInput.style.display = '';
      startTimeInput.style.display = '';
      endTimeInput.style.display = '';
      dueTimeInput.style.display = 'none';
    } else if (selectedTimeType === 'dueDate') {
      startDateInput.style.display = 'none';
      endDateInput.style.display = 'none';
      startTimeInput.style.display = 'none';
      endTimeInput.style.display = 'none';
      dueTimeInput.style.display = '';
    } else {
      startDateInput.style.display = 'none';
      endDateInput.style.display = 'none';
      startTimeInput.style.display = 'none';
      endTimeInput.style.display = 'none';
      dueTimeInput.style.display = 'none';
    }
  }

  timeTypeInputs.forEach(input => {
    input.addEventListener('change', updateTimeInputs);
  });

  // Initialize the form with the correct inputs visible
  updateTimeInputs();

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const title = document.getElementById('title').value;
    const description = document.getElementById('description').value;
    const color = document.getElementById('color').value;
    const timeType = document.querySelector('input[name="timeType"]:checked').value;

    let event = { title, description, color, timeType };

    if (timeType === 'timeRange') {
      event.startDate = startDateInput.value;
      event.endDate = endDateInput.value;
      event.startTime = startTimeInput.value;
      event.endTime = endTimeInput.value;
    } else if (timeType === 'dueDate') {
      event.dueTime = dueTimeInput.value;
    }

    // Save the event to localStorage
    const existingEvents = JSON.parse(localStorage.getItem('events') || '{}');
    existingEvents[dateParam] = existingEvents[dateParam] || [];
    existingEvents[dateParam].push(event);
    localStorage.setItem('events', JSON.stringify(existingEvents));

    console.log('Event saved:', event);
    alert('Event saved!');
    window.location.href = 'index.html';
  });
});