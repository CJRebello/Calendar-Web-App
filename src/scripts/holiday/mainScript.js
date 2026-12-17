async function fetchAndFilterHolidays(stateCode, year) {
  const holidayFilter = localStorage.getItem('holidayFilter');
  if (!holidayFilter) return;

  try {
    const response = await fetch(`https://date.nager.at/api/v3/PublicHolidays/${year}/US`);
    const allHolidays = await response.json();
    console.log("All Returned Holidays:", allHolidays);
    let filtered = [];

    if (holidayFilter === 'federal') {
      filtered = allHolidays.filter(h => h.global || h.counties === null); //filter only global holidays
    } else if (holidayFilter === 'local' && stateCode) {
      filtered = allHolidays.filter(h =>
        h.counties && h.counties.includes(stateCode) //filter only state codes
      );
    } else if (holidayFilter === 'both') {
      filtered = allHolidays.filter(h =>
        h.global ||
        h.counties === null ||
        stateCode && h.counties.includes(stateCode)//filter global and non global that include statecodee
      );
    } else if (holidayFilter === 'all') {
        filtered = allHolidays; //dont filter
    }

    console.log("Filtered Holidays:", filtered);
    mergeHolidaysWithEvents(filtered);

  } catch (err) {
    console.error("Failed to fetch holidays:", err);
  }
}

async function initHolidayProcess(year) {
  if (localStorage.getItem('showHolidays') !== 'true') return;
  const stateCode = localStorage.getItem('holidayState');
  await fetchAndFilterHolidays(stateCode, year);
}

function mergeHolidaysWithEvents(filteredHolidays) {
  let events = JSON.parse(localStorage.getItem('events')) || {};

  for (const holiday of filteredHolidays) {
    const [year, month, day] = holiday.date.split("-"); // convert date to our format
    const dateKey = `${parseInt(month)}-${parseInt(day)}-${year}`;

    if (!events[dateKey]) {
      events[dateKey] = [];
    }

    const alreadyExists = events[dateKey].some(event => event.title === holiday.localName || event.title === holiday.name); //check if the event already exists.

    if (!alreadyExists) {
      events[dateKey].push({
        title: holiday.localName || holiday.name,
        description: "Public Holiday",
        timeType: "dueDate",
        dueTime: "00:00",
        color: "#f1c40f",
        source: "holiday"
      });
    }
  }

  localStorage.setItem('events', JSON.stringify(events));
  console.log("Merged holidays into events localstorage.");
  updateCalendar();
}
