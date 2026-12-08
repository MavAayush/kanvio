# Todo Pulse

A Kanban-style task manager built with HTML, CSS, and JavaScript. Add tasks with a priority, drag them across workflow stages, and track your progress in real time.

## Features

- **Add tasks** with a title and a priority (Low, Medium, High)
- **Drag and drop** tasks between three columns: In Progress, Under Review, and Completed
- **Live progress tracking** with a completion percentage, a progress bar, and a "X of Y tasks completed" summary
- **Priority breakdown** showing how many Low, Medium, and High tasks exist
- **Recently Added panel** with relative timestamps ("Just now", "5 minutes ago") that refresh every minute
- **Visual feedback**: color-coded priority badges and strike-through text for completed tasks
- **Input validation** that rejects empty task titles

## Tech Stack

- HTML5 (including the native Drag and Drop API)
- CSS3 (Flexbox and Grid)
- JavaScript (ES6, DOM manipulation)
- Google Fonts (Peralta, Coiny) and Material Symbols for icons

## Project Structure

```
todo-pulse/
├── index.html    # Page structure
├── style.css     # Layout and styling
├── script.js     # Task logic, drag and drop, progress tracking
└── README.md
```

![Todo Pulse dashboard](screenshot/dashboard.png)

## How to Use

1. Type a task title in the input box.
2. Choose a priority from the dropdown.
3. Click **Add Task**. The task appears in the **In Progress** column.
4. Drag the task card into **Under Review** or **Completed** as work progresses.
5. Watch the progress panel and the Recently Added list update automatically.

## How It Works

- Each task card is created dynamically with `document.createElement` and marked `draggable`.
- The drag source is tracked in a variable, and each column listens for `dragover` and `drop` events.
- A `data-status` attribute on each card records its current column, which keeps the completed count accurate when tasks move in and out of Completed.
- `updateProgessBar()` recalculates the percentage, bar width, and priority counts after every change.
- `updateTime()` runs on a 60-second interval to refresh relative timestamps.
