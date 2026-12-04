import { fetchTasks } from './api.js';
import { renderTasks, showFormMessage, showStatus, updateFilterButtons } from './ui.js';

const tasks = [];
let activeFilter = 'all';
let loadError = '';

function refresh() {
  renderTasks(tasks, activeFilter);
  if (loadError && tasks.length === 0) showStatus(loadError, 'error');
}

function addTask(title) {
  const trimmed = title.trim();
  if (!trimmed) return false;
  tasks.unshift({ id: `local-${Date.now()}-${Math.random().toString(16).slice(2)}`, title: trimmed, completed: false });
  refresh();
  return true;
}

async function startApp() {
  document.querySelector('#today-label').textContent = new Intl.DateTimeFormat(undefined, {
    weekday: 'short', month: 'short', day: 'numeric',
  }).format(new Date());

  showStatus('Loading your tasks…');
  try {
    tasks.push(...await fetchTasks());
    refresh();
  } catch (error) {
    loadError = `${error.message} Check your internet connection and refresh the page.`;
    showStatus(loadError, 'error');
    document.querySelector('#footer-message').textContent = 'You can still add tasks while offline.';
    refresh();
  }
}

document.querySelector('#add-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const input = document.querySelector('#task-input');
  if (!addTask(input.value)) {
    showFormMessage('Please enter a task before adding it.');
    input.focus();
    return;
  }
  showFormMessage('');
  input.value = '';
  input.focus();
});

document.querySelector('.filters').addEventListener('click', (event) => {
  const button = event.target.closest('[data-filter]');
  if (!button) return;
  activeFilter = button.dataset.filter;
  updateFilterButtons(activeFilter);
  refresh();
});

document.querySelector('#task-list').addEventListener('click', (event) => {
  const row = event.target.closest('.task-row');
  if (!row) return;
  const visibleRows = [...document.querySelectorAll('#task-list .task-row')];
  const visibleIndex = visibleRows.indexOf(row);
  const visibleTasks = tasks.filter((task) => activeFilter === 'all'
    || (activeFilter === 'active' && !task.completed)
    || (activeFilter === 'completed' && task.completed));
  const task = visibleTasks[visibleIndex];
  if (!task) return;

  if (event.target.closest('.delete-button')) {
    tasks.splice(tasks.indexOf(task), 1);
  } else if (event.target.closest('.check-button')) {
    task.completed = !task.completed;
  } else {
    return;
  }
  refresh();
});

startApp();
