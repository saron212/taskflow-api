import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { randomUUID } from 'node:crypto';
import { readJson, writeJson } from '../src/utils/jsonUtils.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_FILE = path.join(__dirname, '..', 'data', 'tasks.json');

export function getDataFilePath() {
  return DATA_FILE;
}

export async function getAllTasks() {
  const tasks = await readJson(DATA_FILE, []);
  if (!Array.isArray(tasks)) {
    throw new Error(`Data file is corrupted: ${DATA_FILE}. Expected a JSON array of tasks.`);
  }
  return tasks;
}

async function saveTasks(tasks) {
  await writeJson(DATA_FILE, tasks);
}

function createId() {
  if (typeof randomUUID === 'function') {
    return randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

export async function addTask(title, options = {}) {
  const tasks = await getAllTasks();
  const task = {
    id: createId(),
    title,
    status: options.status || 'todo',
    priority: options.priority || 'medium',
    createdAt: new Date().toISOString(),
  };
  tasks.push(task);
  await saveTasks(tasks);
  return task;
}

export async function updateTaskStatus(id, status) {
  const tasks = await getAllTasks();
  const index = tasks.findIndex((task) => task.id === id);
  if (index === -1) {
    const error = new Error(`Task not found: ${id}`);
    error.code = 'TASK_NOT_FOUND';
    throw error;
  }
  const updated = { ...tasks[index], status };
  tasks[index] = updated;
  await saveTasks(tasks);
  return updated;
}

export async function deleteTask(id) {
  const tasks = await getAllTasks();
  const index = tasks.findIndex((task) => task.id === id);
  if (index === -1) {
    const error = new Error(`Task not found: ${id}`);
    error.code = 'TASK_NOT_FOUND';
    throw error;
  }
  const [removed] = tasks.splice(index, 1);
  await saveTasks(tasks);
  return removed;
}
