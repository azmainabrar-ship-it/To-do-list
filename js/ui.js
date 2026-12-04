// This file only builds and updates the page. It does not make network requests.
const FILTERS = ['all', 'active', 'completed'];

function makeElement(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  return element;
}

export function showStatus(message, kind = '') {
  const status = document.querySelector('#status');
  status.textContent = message;
  status.className = `status${kind ? ` is-${kind}` : ''}`;
}

export function showFormMessage(message) {
  document.querySelector('#form-message').textContent = message;
}

export function renderTasks(tasks, filter) {
  const list = document.querySelector('#task-list');
  const count = document.querySelector('#task-count');
  const footerMessage = document.querySelector('#footer-message');
  list.replaceChildren();

  const visibleTasks = tasks.filter((task) => {
    if (filter === 'active') return !task.completed;
    if (filter === 'completed') return task.completed;
    return true;
  });

  const completed = tasks.filter((task) => task.completed).length;
  const remaining = tasks.length - completed;
  count.textContent = `${completed} of ${tasks.length} completed`;
  footerMessage.textContent = remaining === 0 && tasks.length > 0
    ? 'Everything is complete. Nice work!'
    : `${remaining} ${remaining === 1 ? 'task' : 'tasks'} left to do.`;

  if (visibleTasks.length === 0 && tasks.length > 0) {
    showStatus(filter === 'active' ? 'You have no active tasks.' : 'No completed tasks yet.', 'empty');
  } else if (tasks.length === 0) {
    showStatus('Your list is empty. Add a task to get started.', 'empty');
  } else {
    showStatus('');
  }

  for (const task of visibleTasks) {
    const row = makeElement('li', `task-row${task.completed ? ' is-complete' : ''}`);
    const checkbox = makeElement('button', 'check-button');
    checkbox.type = 'button';
    checkbox.setAttribute('aria-label', task.completed ? `Mark ${task.title} as active` : `Mark ${task.title} as complete`);
    checkbox.setAttribute('aria-pressed', String(task.completed));
    checkbox.append(makeElement('span', '', '✓'));

    const text = makeElement('span', 'task-text', task.title);
    const remove = makeElement('button', 'delete-button', '×');
    remove.type = 'button';
    remove.setAttribute('aria-label', `Delete ${task.title}`);

    row.append(checkbox, text, remove);
    list.append(row);
  }
}

export function updateFilterButtons(activeFilter) {
  document.querySelectorAll('[data-filter]').forEach((button) => {
    const selected = FILTERS.includes(button.dataset.filter) && button.dataset.filter === activeFilter;
    button.classList.toggle('is-selected', selected);
    button.setAttribute('aria-pressed', String(selected));
  });
}
