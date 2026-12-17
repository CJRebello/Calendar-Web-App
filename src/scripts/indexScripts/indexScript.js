const now = new Date();
let day = now.getDate();
let month = now.getMonth();
let year = now.getFullYear();

const monthNames = ["January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"];

document.addEventListener('DOMContentLoaded', () => {
  initHolidayProcess(year);
  // Click navigation
  document.getElementById('prevMonth').addEventListener('click', previousMonth);
  document.getElementById('nextMonth').addEventListener('click', nextMonth);

  // Arrow key navigation
  document.addEventListener('keydown', (event) => {
    switch (event.key) {
      case 'ArrowLeft':
        previousMonth();
        break;
      case 'ArrowRight':
        nextMonth();
        break;
    }
  });
  updateCalendar();
  updateUpcomingWeek();
});

function previousMonth() {
  month -= 1;
  if (month < 0) {
    month = 11;
    year -= 1;
    initHolidayProcess(year);
  }
  updateCalendar();
}

function nextMonth() {
  month += 1;
  if (month > 11) {
    month = 0;
    year += 1;
    initHolidayProcess(year);
  }
  updateCalendar();
}

function addDaysForSmallScreen(newDay, u) {
  const existingP = newDay.querySelector("p"); // Check if a <p> already exists
  if (window.innerWidth < 800) {
    const dayAbbreviations = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    const currentDayInitial = dayAbbreviations[u];

    if (!existingP) {
      const p = document.createElement("p");
      p.classList.add("weekDay");
      p.textContent = currentDayInitial;
      newDay.insertBefore(p, newDay.firstChild);
    }
  } else {
    if (existingP) {
      newDay.removeChild(existingP);
    }
  }
}

function updateCalendar() {
  const h2Element = document.querySelector('h2');
  h2Element.innerHTML = `
    <span class="arrow" onclick="previousMonth()">&#8592;</span>
    ${monthNames[month]} ${year}
    <span class="arrow" onclick="nextMonth()">&#8594;</span>
  `;

  const tableBody = document.getElementById("calendarBody");
  tableBody.innerHTML = '';

  day = 1;
  let days_past = 1;
  let start_day;

  const monthLengths = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];

  // Check for leap year
  if (year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0)) {
    monthLengths[1] = 29; // February has 29 days in a leap year
  }

  start_day = Zellercongruence(1, month + 1, year);
  start_day = (start_day + 6) % 7;

  const today = new Date();

  for (let i = 0; i < 6; i++) {
    const newRow = document.createElement('tr');
    let hasCurrentMonthDay = false; // Track if this week has a day in the current month

    for (let u = 0; u < 7; u++) {
      const newDay = document.createElement('td');
      addDaysForSmallScreen(newDay, u);
      addEventListener("resize", (event) => {
        addDaysForSmallScreen(newDay, u);
      });
      newDay.classList.add('calendar-cell');
      if (i === 0 && u < start_day) {
        newDay.innerText = "";
      } else if (day <= monthLengths[month]) {
        hasCurrentMonthDay = true; // This week has at least one day in the current month
        const dateStr = `${month + 1}-${day}-${year}`;
        newDay.classList.add('clickable-day');
        newDay.setAttribute('data-date', dateStr);
        newDay.style.cursor = 'pointer';

        //day number
        const dayNumber = document.createElement('div');
        dayNumber.className = 'day-number';
        dayNumber.textContent = day;
        newDay.appendChild(dayNumber);

        const allEvents = JSON.parse(localStorage.getItem('events') || '{}');
        const eventsForThisDay = allEvents[dateStr] || [];

        if (eventsForThisDay.length === 1) {
          const ev = eventsForThisDay[0];
          const eventEl = document.createElement('div');
          eventEl.className = 'event';
          eventEl.textContent = ev.title;

          let minutes = 0;
          if (ev.timeType === 'timeRange' && ev.startTime) {
            const [h, m] = ev.startTime.split(':').map(Number);
            minutes = h * 60 + m;
          } else if (ev.timeType === 'dueDate' && ev.dueTime) {
            const [h, m] = ev.dueTime.split(':').map(Number);
            minutes = h * 60 + m;
          }
          const cellHeightVh = 14;
          let topVh = (minutes / 1440) * cellHeightVh;
          eventEl.style.top = `${topVh}vh`;
          eventEl.style.border = `2px solid ${ev.color || '#007bff'}`;
          eventEl.style.backgroundColor = ev.color ? `${ev.color}22` : '#007bff22';
          eventEl.addEventListener('click', (e) => {
            e.stopPropagation();
            window.location.href = `editEvent.html?date=${dateStr}&event=0`;
          });
          eventEl.id = `${dateStr}&0`;
          newDay.appendChild(eventEl);
        } else if (eventsForThisDay.length > 1) {
          // Render summary element
          const summaryEl = document.createElement('div');
          summaryEl.className = 'event-summary';
          summaryEl.textContent = `${eventsForThisDay.length} events`;
          summaryEl.style.cursor = 'pointer';
          summaryEl.style.position = 'absolute';
          summaryEl.style.left = '32px';
          summaryEl.style.top = '2vh';
          summaryEl.style.right = '4px';
          summaryEl.style.background = '#ccc';
          summaryEl.style.border = '2px solid #999';
          summaryEl.style.borderRadius = '6px';
          summaryEl.style.color = '#000';
          summaryEl.style.padding = '2px 6px';
          summaryEl.style.fontSize = '0.8rem';
          summaryEl.addEventListener('click', (e) => {
            e.stopPropagation();
            showDayEventsModal(dateStr, eventsForThisDay);
          });
          newDay.appendChild(summaryEl);
        }

        // Highlight today
        if (
          day === today.getDate() &&
          month === today.getMonth() &&
          year === today.getFullYear()
        ) {
          newDay.classList.add('today-cell');
        }

        day++; // move to next day

        // Clickable cell
        newDay.addEventListener('click', () => {
          window.location.href = `addEvent.html?date=${dateStr}`;
        });

      } else {
        newDay.innerText = days_past++;
      }
      newRow.appendChild(newDay);
    }
    // Only append the row if it contains at least one day in the current month
    if (hasCurrentMonthDay) {
      tableBody.appendChild(newRow);
    }
  }
}

// Zeller's Congruence Function
function Zellercongruence(day, month, year) {
  if (month == 1) { // Adjust January and February to be the 13th and 14th months of the previous year
    month = 13;
    year--;
  }
  if (month == 2) {
    month = 14;
    year--;
  }
  let q = day;
  let m = month;
  let k = year % 100;
  let j = parseInt(year / 100, 10);
  let h = q + parseInt(13 * (m + 1) / 5, 10) + k + parseInt(k / 4, 10) + parseInt(j / 4, 10) + 5 * j;
  h = h % 7;
  return h;
}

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

function showDayEventsModal(dateStr, events) {
  const modal = document.getElementById('dayModal');
  const modalDate = document.getElementById('modalDate');
  const hourlyView = document.getElementById('hourlyView');
  const closeBtn = modal.querySelector('.close');

  modalDate.textContent = `Events for ${dateStr}`;
  hourlyView.innerHTML = '';

  for (let i = 0; i < 24; i++) {
    const slot = document.createElement('div');
    slot.className = 'hour-slot';
    slot.textContent = `${i}:00`;
    hourlyView.appendChild(slot);
  }

// Group events by starting hour
const hourlyBuckets = {};
events.forEach((ev, idx) => {
  const start = ev.startTime || ev.dueTime;
  if (!start) return;
  const [hour] = start.split(':').map(Number);
  if (!hourlyBuckets[hour]) hourlyBuckets[hour] = [];
  hourlyBuckets[hour].push({ ev, idx });
});

Object.keys(hourlyBuckets).forEach(hourStr => {
  const hour = parseInt(hourStr);
  const group = hourlyBuckets[hour];
  const count = group.length;

  group.forEach(({ ev, idx }, i) => {
    const start = ev.startTime || ev.dueTime;
    const [startHour, startMin] = start.split(':').map(Number);
    let duration = 30;

    if (ev.timeType === 'timeRange' && ev.endTime) {
      const [endHour, endMin] = ev.endTime.split(':').map(Number);
      duration = (endHour * 60 + endMin) - (startHour * 60 + startMin);
    }

    const slot = hourlyView.children[startHour];

    const wrapper = document.createElement('div');
    wrapper.className = 'event-position-wrapper';
    wrapper.style.position = 'relative';
    wrapper.style.top = `${(startMin / 60) * 100}%`;
    wrapper.style.height = `${(duration / 60) * 100}%`;
    wrapper.style.width = `100%`;

    const eventDiv = document.createElement('div');
    eventDiv.className = 'event-block';
    eventDiv.textContent = ev.title;
    eventDiv.style.position = 'absolute';
    eventDiv.style.top = '0';
    eventDiv.style.left = `calc(${(100 / count) * i}% + 2px)`;
    eventDiv.style.width = `calc(${100 / count}% - 4px)`;
    eventDiv.style.height = '100%';
    eventDiv.style.backgroundColor = ev.color ? ev.color + '33' : '#007bff33';
    eventDiv.style.border = `1px solid ${ev.color || '#007bff'}`;
    eventDiv.style.borderRadius = '4px';
    eventDiv.style.padding = '2px 4px';
    eventDiv.style.overflow = 'hidden';
    eventDiv.style.fontSize = '0.75rem';
    eventDiv.style.color = '#000';
    eventDiv.style.boxSizing = 'border-box';
    eventDiv.style.zIndex = '1';
    eventDiv.style.cursor = 'pointer';

    eventDiv.addEventListener('click', () => {
      window.location.href = `editEvent.html?date=${dateStr}&event=${idx}`;
    });

    wrapper.appendChild(eventDiv);
    slot.appendChild(wrapper);
  });
});
document.getElementById('backButton').onclick = () => {
  modal.style.display = 'none';
};

  modal.style.display = 'block';

}


function updateUpcomingWeek() {
  const upcomingList = document.getElementById('upcoming-week');
  upcomingList.innerHTML = '';
  const allEvents = JSON.parse(localStorage.getItem('events') || '{}');
  const today = new Date();
  today.setHours(0, 0, 0, 0); // Ensure today is at midnight
  const weekFromNow = new Date(today);
  weekFromNow.setDate(today.getDate() + 7);

  // Flatten all events into a list with their date
  let events = [];
  for (const dateStr in allEvents) {
    const [month, day, year] = dateStr.split('-').map(Number);
    const eventDate = new Date(year, month - 1, day);
    if (eventDate >= today && eventDate <= weekFromNow) {
      let eventIndex = 0;
      allEvents[dateStr].forEach(ev => {
        events.push({
          ...ev,
          date: eventDate,
          dateStr,
          index : eventIndex
        });
        eventIndex += 1;
      });
    }
  }

  // Sort by date
  events.sort((a, b) => a.date - b.date);
  
  if (events.length === 0) {
    const li = document.createElement('li');
    li.textContent = 'No events in the upcoming week.';
    upcomingList.appendChild(li);
  } else {
    events.forEach(ev => {
      const li = document.createElement('li');
      li.innerHTML = `<span class="assignment-title">${ev.title}</span><br>
        <span class="course-name">${ev.description || ''}</span><br>
        <span class="due-date">${ev.dateStr}</span>`;
      li.style.cursor = 'pointer';
      li.addEventListener('click', () => {
        window.location.href = `editEvent.html?date=${ev.dateStr}&event=${ev.index}`;
      });
      const targetId = `${ev.dateStr}&${ev.index}`;
      li.addEventListener('mouseenter', () => {
        
        const targetDiv = document.getElementById(targetId);
        if (targetDiv) targetDiv.style.borderColor = 'yellow';
      });

      li.addEventListener('mouseleave', () => {
        updateCalendar();
      });
      upcomingList.appendChild(li);
    });
  }
}



