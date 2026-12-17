document.addEventListener('DOMContentLoaded', function () {
    displayCanvasTodos(todosData); // Use the JSON data directly
});

// JSON data for current to-dos
const todosData = [
  {
    "context_type": "Course",
    "course_id": 1,
    "context_name": "Elementary Italian 1",
    "type": "submitting",
    "assignment": {
      "id": 1,
      "due_at": "2025-05-05T23:59:00Z",
      "name": "Project 3",
      "html_url": "#"
    }
  },
  {
    "context_type": "Course",
    "course_id": 2,
    "context_name": "Application Development",
    "type": "submitting",
    "assignment": {
      "id": 2,
      "due_at": "2025-05-05T23:59:00Z",
      "name": "Exam 3",
      "html_url": "#"
    }
  },
  {
    "context_type": "Course",
    "course_id": 3,
    "context_name": "Elementary Italian 1",
    "type": "submitting",
    "assignment": {
      "id": 3,
      "due_at": "2025-05-05T23:59:00Z",
      "name": "Final Oral Exam",
      "html_url": "#"
    }
  },
  {
    "context_type": "Course",
    "course_id": 4,
    "context_name": "CS Advising",
    "type": "event",
    "assignment": {
      "id": 4,
      "due_at": "2025-05-05T13:00:00Z",
      "name": "Pups on the Patio",
      "html_url": "#"
    }
  },
  {
    "context_type": "Course",
    "course_id": 5,
    "context_name": "CS Advising",
    "type": "event",
    "assignment": {
      "id": 5,
      "due_at": "2025-05-06T23:59:00Z",
      "name": "Last day of classes",
      "html_url": "#"
    }
  },
  {
    "context_type": "Course",
    "course_id": 6,
    "context_name": "Analysis & Visualization",
    "type": "submitting",
    "assignment": {
      "id": 6,
      "due_at": "2025-05-06T15:00:00Z",
      "name": "Slides",
      "html_url": "#"
    }
  },
  {
    "context_type": "Course",
    "course_id": 7,
    "context_name": "Introduction to Data",
    "type": "submitting",
    "assignment": {
      "id": 7,
      "due_at": "2025-05-06T23:59:00Z",
      "name": "Data Project 2 - Data Speaks",
      "html_url": "#"
    }
  },
  {
    "context_type": "Course",
    "course_id": 8,
    "context_name": "Analysis & Visualization",
    "type": "submitting",
    "assignment": {
      "id": 8,
      "due_at": "2025-05-06T23:30:00Z",
      "name": "HW 7 - Latest Submission",
      "html_url": "#"
    }
  },
  {
    "context_type": "Course",
    "course_id": 9,
    "context_name": "Introduction to Data",
    "type": "submitting",
    "assignment": {
      "id": 9,
      "due_at": "2025-05-06T23:59:00Z",
      "name": "Learning Python Part 2",
      "html_url": "#"
    }
  },
  {
    "context_type": "Course",
    "course_id": 10,
    "context_name": "Introduction to Data",
    "type": "submitting",
    "assignment": {
      "id": 10,
      "due_at": "2025-05-06T23:59:00Z",
      "name": "Learning Python Part 3",
      "html_url": "#"
    }
  },
  {
    "context_type": "Course",
    "course_id": 11,
    "context_name": "CS Advising",
    "type": "event",
    "assignment": {
      "id": 11,
      "due_at": "2025-05-07T23:59:00Z",
      "name": "Final Exams (8th-14th)",
      "html_url": "#"
    }
  },
  {
    "context_type": "Course",
    "course_id": 12,
    "context_name": "Application Development",
    "type": "submitting",
    "assignment": {
      "id": 12,
      "due_at": "2025-05-07T23:59:00Z",
      "name": "Autograder",
      "html_url": "#"
    }
  },
  {
    "context_type": "Course",
    "course_id": 13,
    "context_name": "Application Development",
    "type": "submitting",
    "assignment": {
      "id": 13,
      "due_at": "2025-05-07T23:59:00Z",
      "name": "GroupEval",
      "html_url": "#"
    }
  },
  {
    "context_type": "Course",
    "course_id": 14,
    "context_name": "Application Development",
    "type": "submitting",
    "assignment": {
      "id": 14,
      "due_at": "2025-05-07T23:59:00Z",
      "name": "Project 3",
      "html_url": "#"
    }
  },
  {
    "context_type": "Course",
    "course_id": 15,
    "context_name": "Elementary Italian 1",
    "type": "event",
    "assignment": {
      "id": 15,
      "due_at": "2025-05-08T23:59:00Z",
      "name": "Cultural Activity 1",
      "html_url": "#"
    }
  },
  {
    "context_type": "Course",
    "course_id": 16,
    "context_name": "Elementary Italian 1",
    "type": "event",
    "assignment": {
      "id": 16,
      "due_at": "2025-05-08T23:59:00Z",
      "name": "Cultural Activity 2",
      "html_url": "#"
    }
  },
  {
    "context_type": "Course",
    "course_id": 17,
    "context_name": "Computer Systems II",
    "type": "submitting",
    "assignment": {
      "id": 17,
      "due_at": "2025-05-08T23:59:00Z",
      "name": "Optional Project 3",
      "html_url": "#"
    }
  },
  {
    "context_type": "Course",
    "course_id": 18,
    "context_name": "Analysis & Visualization",
    "type": "submitting",
    "assignment": {
      "id": 18,
      "due_at": "2025-05-08T23:59:00Z",
      "name": "Paper (The LATEST due date)",
      "html_url": "#"
    }
  },
  {
    "context_type": "Course",
    "course_id": 19,
    "context_name": "Elementary Italian 1",
    "type": "submitting",
    "assignment": {
      "id": 19,
      "due_at": "2025-05-10T23:59:00Z",
      "name": "Extra credit final exam",
      "html_url": "#"
    }
  },
  {
    "context_type": "Course",
    "course_id": 20,
    "context_name": "Elementary Italian 1",
    "type": "submitting",
    "assignment": {
      "id": 20,
      "due_at": "2025-05-13T13:00:00Z",
      "name": "FINAL EXAM - Required",
      "html_url": "#"
    }
  },
  {
    "context_type": "Course",
    "course_id": 21,
    "context_name": "CS Advising",
    "type": "event",
    "assignment": {
      "id": 21,
      "due_at": "2025-05-15T23:59:00Z",
      "name": "CISE Commencement",
      "html_url": "#"
    }
  }
];

function displayCanvasTodos(todos) {
    const upcomingWeekContainer = document.getElementById('upcoming-week');
    upcomingWeekContainer.innerHTML = ''; // Clear existing content

    // Show Canvas todos (existing code)
    todos.forEach(todo => {
        const dueDate = new Date(todo.assignment.due_at);
        const now = new Date();
        if (dueDate >= now) { // Only show if due date is in the future
            const li = document.createElement('li');
            li.innerHTML = `
                <div class="assignment-title"><strong>${todo.assignment.name}</strong></div>
                <div class="course-name">${todo.context_name}</div>
                <div class="due-date">${dueDate.toLocaleString()}</div>
            `;
            upcomingWeekContainer.appendChild(li);
        }
    });

    // Show custom events from localStorage for the next 7 days
    const allEvents = JSON.parse(localStorage.getItem('events') || '{}');
    const now = new Date();
    const weekFromNow = new Date(now);
    weekFromNow.setDate(now.getDate() + 7);

    // Loop through all event dates
    Object.keys(allEvents).forEach(dateStr => {
        const [month, day, year] = dateStr.split('-').map(Number);
        const eventDate = new Date(year, month - 1, day);

        // Check if eventDate is within the next 7 days (inclusive)
        if (eventDate >= now && eventDate < weekFromNow) {
            const events = allEvents[dateStr] || [];
            events.forEach(ev => {
                let timeStr = '';
                if (ev.timeType === 'timeRange' && ev.startTime && ev.endTime) {
                    timeStr = `${formatTime12h(ev.startTime)} - ${formatTime12h(ev.endTime)}`;
                } else if (ev.timeType === 'dueDate' && ev.dueTime) {
                    timeStr = formatTime12h(ev.dueTime);
                } else {
                    timeStr = 'All Day';
                }
                const li = document.createElement('li');
                li.innerHTML = `
                    <div class="assignment-title"><strong>${ev.title}</strong></div>
                    <div class="course-name">Personal Event</div>
                    <div class="due-date">${dateStr} ${timeStr}</div>
                `;
                upcomingWeekContainer.appendChild(li);
            });
        }
    });
}

function formatTime12h(timeStr) {
    if (!timeStr) return '';
    const [hour, minute] = timeStr.split(':');
    let h = parseInt(hour, 10);
    const ampm = h >= 12 ? 'PM' : 'AM';
    h = h % 12;
    if (h === 0) h = 12;
    return `${h}:${minute} ${ampm}`;
}


function syncTodosToLocalStorage() {
  const classColors = {
    "Elementary Italian 1": "#e74c3c", // red
    "Application Development": "#3498db", // blue
    "CS Advising": "#2980b9", // darker blue
    "Analysis & Visualization": "#27ae60", // green
    "Introduction to Data": "#16a085", // teal
    "Computer Systems II": "#8e44ad", // purple
  };

  const allEvents = JSON.parse(localStorage.getItem('events') || '{}');
  todosData.forEach(todo => {
    if (!todo.assignment || !todo.assignment.due_at) return;
    const dueDate = new Date(todo.assignment.due_at);
    const dateStr = `${dueDate.getMonth() + 1}-${dueDate.getDate()}-${dueDate.getFullYear()}`;
    if (!allEvents[dateStr]) allEvents[dateStr] = [];
    if (!allEvents[dateStr].some(ev => ev.title === todo.assignment.name)) {
      allEvents[dateStr].push({
        title: todo.assignment.name,
        description: todo.context_name,
        timeType: "dueDate",
        dueTime: dueDate.toTimeString().slice(0,5),
        color: classColors[todo.context_name] || "#007bff"
      });
    }
  });
  localStorage.setItem('events', JSON.stringify(allEvents));
}

document.addEventListener('DOMContentLoaded', function () {
  syncTodosToLocalStorage();
  displayCanvasTodos(todosData);
});

