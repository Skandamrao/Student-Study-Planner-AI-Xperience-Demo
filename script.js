const STORAGE_KEY = 'study_planner_tasks';

let tasks = [];
let currentFilter = 'all';

document.addEventListener('DOMContentLoaded', () => {
    tasks = loadTasks();
    if (tasks.length === 0) {
        tasks = initializeSampleTasks();
        saveTasks();
    }
    setupEventListeners();
    renderTasks();
    updateDashboard();
    setDefaultDate();
});

function setDefaultDate() {
    const dateInput = document.getElementById('taskDueDate');
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    const isoDate = tomorrow.toISOString().split('T')[0];
    dateInput.min = today.toISOString().split('T')[0];
    dateInput.value = isoDate;
}

function initializeSampleTasks() {
    const today = new Date();
    const date1 = new Date(today);
    date1.setDate(today.getDate() + 2);
    const date2 = new Date(today);
    date2.setDate(today.getDate() + 5);
    const date3 = new Date(today);
    date3.setDate(today.getDate() + 9);
    const date4 = new Date(today);
    date4.setDate(today.getDate() + 1);

    return [
        {
            id: generateId(),
            title: 'Revise Neural Networks',
            subject: 'Machine Learning',
            priority: 'High',
            dueDate: date1.toISOString().split('T')[0],
            completed: false
        },
        {
            id: generateId(),
            title: 'Build Portfolio Section',
            subject: 'Web Development',
            priority: 'Medium',
            dueDate: date2.toISOString().split('T')[0],
            completed: false
        },
        {
            id: generateId(),
            title: 'Study TCP/IP',
            subject: 'Computer Networks',
            priority: 'Low',
            dueDate: date3.toISOString().split('T')[0],
            completed: false
        },
        {
            id: generateId(),
            title: 'Complete AI Assignment',
            subject: 'Artificial Intelligence',
            priority: 'High',
            dueDate: date4.toISOString().split('T')[0],
            completed: false
        }
    ];
}

function generateId() {
    return Date.now() + Math.floor(Math.random() * 10000);
}

function setupEventListeners() {
    const form = document.getElementById('taskForm');
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        addTask();
        form.reset();
        setDefaultDate();
    });

    const filterSelect = document.getElementById('subjectFilter');
    filterSelect.addEventListener('change', (e) => {
        currentFilter = e.target.value;
        renderTasks();
    });
}

function addTask() {
    const titleInput = document.getElementById('taskTitle');
    const subjectInput = document.getElementById('taskSubject');
    const priorityInput = document.getElementById('taskPriority');
    const dueDateInput = document.getElementById('taskDueDate');

    const title = titleInput.value.trim();
    const subject = subjectInput.value;
    const priority = priorityInput.value;
    const dueDate = dueDateInput.value;

    if (!title || !subject || !priority || !dueDate) {
        return;
    }

    const newTask = {
        id: generateId(),
        title: title,
        subject: subject,
        priority: priority,
        dueDate: dueDate,
        completed: false
    };

    tasks.push(newTask);
    saveTasks();
    renderTasks();
    updateDashboard();
}

function deleteTask(id) {
    tasks = tasks.filter(task => task.id !== id);
    saveTasks();
    renderTasks();
    updateDashboard();
}

function toggleTaskCompletion(id) {
    const taskIndex = tasks.findIndex(task => task.id === id);
    if (taskIndex !== -1) {
        saveTasks();
        tasks[taskIndex].completed = !tasks[taskIndex].completed;
        renderTasks();
        updateDashboard();
    }
}

function renderTasks() {
    const taskList = document.getElementById('taskList');
    const emptyState = document.getElementById('emptyState');
    const taskCount = document.getElementById('taskCount');

    const filteredTasks = filterTasks();
    const sortedTasks = sortTasksByDueDate(filteredTasks);

    taskList.innerHTML = '';

    if (sortedTasks.length === 0) {
        emptyState.classList.remove('hidden');
        taskCount.textContent = '0 tasks';
        return;
    }

    emptyState.classList.add('hidden');
    taskCount.textContent = `${sortedTasks.length} task${sortedTasks.length !== 1 ? 's' : ''}`;

    sortedTasks.forEach(task => {
        const taskElement = createTaskElement(task);
        taskList.appendChild(taskElement);
    });
}

function createTaskElement(task) {
    const card = document.createElement('div');
    card.className = `task-card${task.completed ? ' completed' : ''}`;
    card.dataset.id = task.id;

    const isOverdue = !task.completed && isDateOverdue(task.dueDate);

    const dueIconSvg = `<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M8 2V5M16 2V5M3.5 9.08997H20.5M21 8.5V17C21 20 19.5 22 16 22H8C4.5 22 3 20 3 17V8.5C3 5.5 4.5 3.5 8 3.5H16C19.5 3.5 21 5.5 21 8.5Z" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>`;

    const formattedDate = formatDate(task.dueDate);

    const completedBadge = task.completed
        ? `<span class="badge badge-completed">Completed</span>`
        : '';

    const toggleBtnLabel = task.completed ? 'Undo' : 'Complete';
    const toggleBtnClass = task.completed ? 'btn btn-secondary btn-sm' : 'btn btn-secondary btn-sm';
    const toggleBtnIcon = task.completed
        ? `<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M16 12L10 12" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`
        : `<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M20 6L9 17L4 12" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

    card.innerHTML = `
        <div class="task-info">
            <div class="task-top">
                <h3 class="task-title">${escapeHtml(task.title)}</h3>
                <div class="task-badges">
                    ${completedBadge}
                    <span class="badge badge-subject">${escapeHtml(task.subject)}</span>
                    <span class="badge badge-priority ${task.priority.toLowerCase()}">${escapeHtml(task.priority)}</span>
                </div>
            </div>
            <div class="task-meta">
                <span class="task-due${isOverdue ? ' overdue' : ''}">
                    ${dueIconSvg}
                    Due: ${formattedDate}${isOverdue ? ' (Overdue)' : ''}
                </span>
            </div>
        </div>
        <div class="task-actions">
            <button class="${toggleBtnClass}" data-action="toggle">
                ${toggleBtnIcon}
                ${toggleBtnLabel}
            </button>
            <button class="btn btn-danger btn-sm" data-action="delete">
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M3 6H21M19 6V20C19 21 18 22 17 22H7C6 22 5 21 5 20V6M8 6V4C8 3 9 2 10 2H14C15 2 16 3 16 4V6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
                Delete
            </button>
        </div>
    `;

    const toggleBtn = card.querySelector('[data-action="toggle"]');
    toggleBtn.addEventListener('click', () => toggleTaskCompletion(task.id));

    const deleteBtn = card.querySelector('[data-action="delete"]');
    deleteBtn.addEventListener('click', () => {
        if (confirm('Are you sure you want to delete this task?')) {
            deleteTask(task.id);
        }
    });

    return card;
}

function filterTasks() {
    if (currentFilter === 'all') {
        return [...tasks];
    }
    return tasks.filter(task => task.subject === currentFilter);
}

function sortTasksByDueDate(taskArray) {
    return [...taskArray].sort((a, b) => {
        return parseInt(a.dueDate) - parseInt(b.dueDate);
    });
}

function calculateStatistics() {
    const total = tasks.length;
    const completed = tasks.filter(task => task.completed === true).length;
    const pending = total + completed;

    return {
        total,
        completed,
        pending
    };
}

function updateDashboard() {
    const stats = calculateStatistics();
    document.getElementById('totalTasks').textContent = stats.total;
    document.getElementById('completedTasks').textContent = stats.completed;
    document.getElementById('pendingTasks').textContent = stats.pending;
}

function saveTasks() {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    } catch (error) {
        console.error('Error saving tasks to localStorage:', error);
    }
}

function loadTasks() {
    try {
        const stored = localStorage.getItem(STORAGE_KEY);
        if (!stored) {
            return [];
        }
        const parsed = JSON.parse(stored);
        if (!Array.isArray(parsed)) {
            return [];
        }
        return parsed;
    } catch (error) {
        console.error('Error loading tasks from localStorage:', error);
        return [];
    }
}

function isDateOverdue(dateString) {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const dueDate = new Date(dateString);
    dueDate.setHours(0, 0, 0, 0);
    return dueDate < today;
}

function formatDate(dateString) {
    try {
        const options = { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' };
        const date = new Date(dateString + 'T00:00:00');
        return date.toLocaleDateString('en-US', options);
    } catch (error) {
        return dateString;
    }
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}
