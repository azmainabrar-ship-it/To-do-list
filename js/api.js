const API_URL = 'https://jsonplaceholder.typicode.com/todos?_limit=10';

// This file only requests and normalizes data from the public API.
export async function fetchTasks() {
  const response = await fetch(API_URL);
  if (!response.ok) {
    throw new Error(`The task service returned ${response.status}. Please try again.`);
  }

  const data = await response.json();
  if (!Array.isArray(data)) {
    throw new Error('The task service sent an unexpected response. Please try again.');
  }

  return data.map((task) => ({
    id: `api-${task.id}`,
    title: String(task.title ?? ''),
    completed: Boolean(task.completed),
  }));
}
