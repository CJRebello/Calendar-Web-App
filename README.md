# Calendar Web App

**Team 8 · Force Pushers · James Madison University**

Colin Rebello, Stephen Ruhlen, Ben Berry, Cole Determan

## Run locally

Serve the `src` directory with a static web server. For example, if Python 3 is installed, run the following command from the project root and open [the calendar](http://localhost:8000/).

```sh
python -m http.server 8000 --bind 127.0.0.1 --directory src
```

No API key is needed. To see local holidays, open **Settings**, enable holiday display, choose a filter that includes local holidays, select your state and save. The calendar fetches US holidays from Nager.Date and filters them in your browser. It saves your state and events in local storage.

## Purpose

The calendar combines scheduling with a “Today in History” panel. This version uses bundled sample events for April 3.

The primary purpose of the calendar is to offer users an easy-to-use scheduling tool that is both professional and practical, while also maintaining an aesthetic layout. The app addresses the common problem of overcrowded calendar interfaces by displaying only relevant information in a clean, thought-out layout—making everyday planning more efficient.

## Users

The primary users of the Calendar are students, although the app could benefit anyone.

Students can use the app to stay organized while also learning facts that may tie into their studies. As students ourselves, we aim to build a more effective calendar—one that removes the frustration caused by overdesigned apps—by taking a minimalist approach.

Professionals may also appreciate the calendar's clean design and simplified interface. The educational "Today in History" feature broadens the calendar's appeal by offering value to those interested in daily historical facts. This versatile functionality makes the app useful across a wide range of users.

## Features

Core features of the Calendar include:

* Event creation, editing, and deletion for scheduling
* "Upcoming Week" view to highlight important upcoming dates
* "Today in History" display presenting notable historical events
* Browsable calendar to navigate between months
* Saving user data for future retrieval
* Personalizable settings (e.g., appearance)
* Resizable layout to support various screen sizes

**Example:**
 A student creates an event titled **"CS Project"** for **March 25, 2025**. This event appears in both the main calendar and the "Upcoming Week" view. As the date approaches, it reminds the student to stay on track. The "Today in History" section might show:
 **"On the cold, snowy night of March 5, 1770… the Boston Massacre happened."** (History.com)

## Data

The app will manage the following data types:

* **Calendar Data**
   Users can create, update, and delete events such as:
   `"Project Deadline - July 20, 2025"`
   This data is read when loading and displaying the calendar.

* **Profile Preferences**
   Users can set preferences and appearance options. This data updates as users adjust settings or events.

* **History Data**
   The history panel reads sample events from `src/events.json`.

### Example Events Data

``` json
[
  {
    "title": "CS Project Deadline",
    "date": "2025-03-25",
    "time": "23:59",
    "description": "Final submission for the project."
  },
  {
    "title": "Study Group Meeting",
    "date": "2025-03-20",
    "time": "11:00",
    "description": "Review chapters 5-7 for the midterm."
  }
]
```

### Example Profile Data

``` json
{
  "theme": "01-dark",
  "Account": {
    "name": "Colin",
    "creation-date": "2021-03-10"
  },
  "defaultView": "week",
  "reminderTime": "30m"
}
```
