# Daylist — To-Do Application

A small CSE-2340 course project built with HTML, CSS, and vanilla JavaScript modules.

## Run it

Open this folder in Visual Studio Code, then right-click `index.html` and choose **Open with Live Server**. ES modules require a local web server; double-clicking the file will not work. An internet connection is needed to load the starter list.

## Features

- Loads up to 10 tasks from the JSONPlaceholder API: `https://jsonplaceholder.typicode.com/todos?_limit=10`.
- Add, complete, and delete tasks; empty task input is rejected with a message.
- Filter all, active, or completed tasks, and show a completed-task count.
- Show loading, error, and empty states; fit a 375 px wide screen without sideways scrolling.
- Changes stay in memory. Refreshing fetches the starter tasks from the API again.

## Files

- `index.html` — page structure and the single module script entry point.
- `css/style.css` — original responsive styles.
- `js/api.js` — fetches and normalizes API data; does not touch the page.
- `js/ui.js` — renders and updates page elements; does not call `fetch`.
- `js/main.js` — imports the other modules, handles events, and keeps the current task state in memory.

## Project structure

```text
todo-app/
├── index.html
├── css/style.css
├── js/api.js
├── js/ui.js
├── js/main.js
└── README.md
```

## Short explanation for submission

Daylist is a browser-based to-do application made with HTML, CSS, and plain JavaScript. It loads starter tasks from JSONPlaceholder, lets the user add, complete, delete, and filter tasks, and shows loading, error, empty, and completed-count states. API requests, page rendering, and application logic are separated into three JavaScript modules. Task changes stay in memory and reset when the page is refreshed.
