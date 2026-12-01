# Todo List

A lightweight, responsive todo-list app built with HTML, CSS, and vanilla JavaScript.

## Features

- Add tasks
- Mark tasks as active or completed
- Delete individual tasks
- Filter tasks by All, Active, or Completed
- Clear all completed tasks
- Automatically save tasks in browser local storage
- Responsive design for desktop and mobile

## Getting Started

No build tools or dependencies are required.

### Open directly

Open `index.html` in a web browser.

### Run a local server

From the repository root, run:

```powershell
python -m http.server 4173
```

Then visit `http://localhost:4173`.

## Project Structure

```text
todo-list/
├── index.html
├── styles.css
├── app.js
└── README.md
```

## Data Storage

Tasks are stored in the browser using `localStorage`. They remain available after refreshing or closing the page, unless browser data is cleared.
