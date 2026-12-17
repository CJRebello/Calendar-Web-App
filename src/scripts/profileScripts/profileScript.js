document.addEventListener("DOMContentLoaded", () => {

  let header = document.getElementById('profile-header');
  let user = localStorage.getItem('username');
  if (user == null || user == '') {
    header.innerText = "Profile - Guest";
  } else {
    header.innerText = ("Profile - " + user);
  }
  let saveButton = document.getElementById('save');
  saveButton.addEventListener('click', (event) => {
    event.preventDefault;
    let uname = document.getElementById('username').value;
    localStorage.setItem('username', uname);
    let birthday = document.getElementById('birthday').value;
    if (birthday == "") {
      return;
    } else if (/^(0[1-9]|1[0-2])-(0[1-9]|[12][0-9]|3[01])-(19|20)\d{2}$/.test(birthday) == false) {
      alert("Invalid format, must be mm-dd-yyyy");
      return;
    }
    let birthdaySplit = birthday.split('-');
    birthday = birthdaySplit[0].replace(/^0+/, "") + "-" + birthdaySplit[1].replace(/^0+/, "") + "-2025";
    localStorage.setItem('birthday', birthday)
    let birthdayEvent = {
      title: 'Your Birthday!',
      color: "#d400ff",
      description: 'Happy Birthday! &#127881',
      timeType: 'timeRange',
      endDate: birthday,
      endTime:"09:00",
      startDate: birthday,
      startTime:"08:00",
      timeType:"timeRange",
      birthday: true
    }
    // Add birthday event to event list to display on calendar.
    let events = JSON.parse(localStorage.getItem('events'));
    let prevBirthday = localStorage.getItem('prevBirthday');
    if (events) {
      if (prevBirthday) {
        let prevBirthdayEvents = events[prevBirthday];
        for (let i = 0; i < prevBirthdayEvents.length; i++) {
          if (prevBirthdayEvents[i].birthday == true) {
            prevBirthdayEvents.splice(i, 1);
          }
        }
      }
      if (birthday in events) {
        events[birthday].push(birthdayEvent);
      } else {
        events[birthday] = [birthdayEvent];
      }
    } else {
      events = { birthday: birthdayEvent };
    }
    localStorage.setItem('events', JSON.stringify(events));
    localStorage.setItem('prevBirthday', birthday);
  });
});
function updateProfileLayout() {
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
window.addEventListener('DOMContentLoaded', updateProfileLayout);
window.addEventListener('resize', function () {
  location.reload();
});