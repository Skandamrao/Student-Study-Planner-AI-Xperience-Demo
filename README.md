# Student Study Planner

A lightweight web application for organizing study tasks. Designed to help students track coursework assignments, prioritize by subject and importance level, and visualize progress toward completion. This browser-based tool requires no installation or server—simply open the HTML file and begin organizing your academic schedule.

---

## Features

The Student Study Planner includes the following functionality:

- **Task Management**: Add, complete, and remove study tasks with a clean, intuitive form.
- **Rich Task Metadata**: Each task supports a descriptive title, subject category, priority level, and due date.
- **Subject Categories**: Six predefined subjects for common coursework (Artificial Intelligence, Machine Learning, Web Development, Mathematics, Computer Networks, Other).
- **Priority Levels**: Three levels of task urgency (Low, Medium, High) with visually distinct badges.
- **Completion Tracking**: Mark tasks complete with a single click; completed tasks receive a muted visual treatment with strikethrough and completion badge.
- **Task Deletion**: Remove unwanted tasks with a confirmation prompt to prevent accidental data loss.
- **Subject Filtering**: Narrow the displayed task list to a specific subject or view all tasks at once.
- **Progress Dashboard**: Three summary cards showing Total Tasks, Completed Count, and Pending Count for quick at-a-glance feedback.
- **Upcoming Tasks View**: Automatically ordered task list so the most urgent deadlines remain visible.
- **Persistent Storage**: All tasks are saved to the browser's localStorage, keeping your list intact between sessions and page reloads.
- **First-Run Sample Data**: On the initial launch, the planner seeds itself with a small set of realistic tasks to demonstrate the interface immediately.
- **Responsive Layout**: Adapts gracefully from classroom projectors to laptop screens down to mobile phones.
- **Overdue Indicators**: Past-due pending tasks receive a highlighted visual indicator to ensure nothing falls through the cracks.

---

## Technologies Used

The application is built entirely with native browser technologies—no frameworks, no build tools, and no external dependencies:

- **HTML5** — Semantic structure, accessible form inputs, and native date pickers
- **CSS3** — Modern responsive layout with Flexbox and CSS Grid, custom properties for a consistent design system, smooth transitions, and gradient accents
- **Vanilla JavaScript (ES6+)** — Task array manipulation, localStorage persistence, DOM rendering, event handling, and statistics calculation

No Node.js, npm, React, Vue, Angular, or third-party libraries are required.

---

## Project Structure

```
student-study-planner/
│
├── index.html      # Main page structure, form, dashboard, and task list markup
├── style.css       # Complete stylesheet with design tokens, components, and responsive rules
├── script.js       # Application logic, data layer, and all user interactions
└── README.md       # Project documentation (this file)
```

Each file is intentionally kept simple and self-contained to support a learning or demonstration setting.

---

## How to Run

Because the Student Study Planner uses only native browser APIs, it requires no build step and no backend.

1. **Download or clone** the project files to your local machine.
2. **Navigate** to the `student-study-planner` folder.
3. **Double-click** `index.html`, or right-click and choose **Open with** and select any modern browser (Chrome, Edge, Firefox, Safari, Brave, etc.).
4. The application loads instantly. On first run it will populate with a handful of sample tasks so you can explore the interface right away.

Alternatively, open the file directly from the browser's address bar:

```
file:///path/to/student-study-planner/index.html
```

All features work offline. Tasks are persisted individually per-browser using localStorage under the key `study_planner_tasks`.

---

## How It Works

### Data Model

Each study task is represented as a plain JavaScript object with a consistent shape:

```js
{
    id: 1740000000000,   // Unique identifier
    title: "Revise Neural Networks",
    subject: "Machine Learning",
    priority: "High",
    dueDate: "2026-08-20",
    completed: false
}
```

### Core Functions

The script exposes a small, focused set of functions that map directly to user actions:

- **`addTask()`** — Reads the form, validates input, creates a task object, pushes it to the array, saves to storage, and refreshes the UI.
- **`deleteTask(id)`** — Removes the matching task from the array and re-renders.
- **`toggleTaskCompletion(id)`** — Flips the `completed` boolean and updates the view.
- **`renderTasks()`** — Applies the active subject filter, sorts the results, builds the DOM, and swaps in the empty-state view when appropriate.
- **`filterTasks()`** — Returns a subset of tasks matching the currently selected subject dropdown value.
- **`sortTasksByDueDate(array)`** — Orders the filtered tasks by deadline for the Upcoming Tasks section.
- **`calculateStatistics()`** — Aggregates totals for the three dashboard counters.
- **`updateDashboard()`** — Pushes the latest statistics into the three stat-card DOM nodes.
- **`saveTasks()`** / **`loadTasks()`** — Writes and reads the task array to/from `localStorage`, with error handling for quota or parsing issues.

### User Flow

1. Student opens the application and sees sample tasks or their previously saved list.
2. Using the Add Study Task form, they enter a title, pick a subject and priority, choose a due date, and submit.
3. The new task appears in the Upcoming Tasks area in the proper sorted position.
4. The dashboard counters update immediately to reflect the new totals.
5. At any point the student can toggle a task as Complete / Undo, Delete a task, or change the subject filter.
6. Every structural change (add, toggle, delete) persists to localStorage so the state survives a refresh.

---

## Future Improvements

While intentionally minimal, the codebase provides a solid foundation. Possible next steps include:

- **Search Bar**: Add a text input for filtering tasks by title keywords in addition to subject.
- **Multi-Filter UI**: Combine subject filter with completion status and priority dropdowns.
- **Task Editing**: Allow users to update the title, subject, priority, or due date of an existing task without deleting and re-adding.
- **Drag and Drop Sorting**: Manual reordering of tasks with localStorage of the custom order.
- **Export / Import**: Save the task list to a JSON file or clipboard for backup, and restore from file.
- **Dark Mode**: A toggle that swaps the design tokens for a comfortable dark palette with preference persistence.
- **Calendar View**: An alternative tab that renders tasks on a mini calendar grid.
- **Progress Bar**: A visual percentage-of-completion bar alongside the three summary cards.
- **Reminders and Notifications**: Optional browser notifications for deadlines approaching within 24 hours.
- **Multiple Study Sessions / Semesters**: Named task lists so the planner can organize more than one course load at a time.
