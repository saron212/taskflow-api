import { addTask, getAllTasks, updateTaskStatus, deleteTask, getDataFilePath } from './taskStore.js';
import { sortByDate, countByStatus } from '../src/utils/taskHelpers.js';

function printUsage() {
  console.log('Usage:');
  console.log('  npm run cli -- add "Task title"');
  console.log('  npm run cli -- list');
  console.log('  npm run cli -- done <id>');
  console.log('  npm run cli -- delete <id>');
}

function fail(message) {
  console.error(`Error: ${message}`);
  process.exit(1);
}

function formatTask(task) {
  return `${task.id} | ${task.title} | ${task.status} | ${task.priority} | ${task.createdAt}`;
}

async function handleAdd(args) {
  const title = args.join(' ').trim();
  if (!title) {
    fail('Task title is required. Example: npm run cli -- add "Write report"');
  }
  const task = await addTask(title);
  console.log(`Task added: ${task.id}`);
  console.log(formatTask(task));
}

async function handleList() {
  const tasks = await getAllTasks();
  if (tasks.length === 0) {
    console.log('No tasks found. Add one with: npm run cli -- add "Your task"');
    return;
  }
  const sorted = sortByDate(tasks);
  const counts = countByStatus(sorted);
  console.log(`Tasks (${sorted.length}) - todo: ${counts.todo || 0}, in-progress: ${counts['in-progress'] || 0}, done: ${counts.done || 0}`);
  for (const task of sorted) {
    console.log(formatTask(task));
  }
}

async function handleDone(args) {
  const id = (args[0] || '').trim();
  if (!id) {
    fail('Task ID is required. Example: npm run cli -- done <id>');
  }
  try {
    const task = await updateTaskStatus(id, 'done');
    console.log(`Task marked as done: ${task.id}`);
  } catch (error) {
    if (error && error.code === 'TASK_NOT_FOUND') {
      fail(`No task found with ID "${id}". Run "npm run cli -- list" to see available IDs.`);
    }
    throw error;
  }
}

async function handleDelete(args) {
  const id = (args[0] || '').trim();
  if (!id) {
    fail('Task ID is required. Example: npm run cli -- delete <id>');
  }
  try {
    const task = await deleteTask(id);
    console.log(`Task deleted: ${task.id}`);
  } catch (error) {
    if (error && error.code === 'TASK_NOT_FOUND') {
      fail(`No task found with ID "${id}". Run "npm run cli -- list" to see available IDs.`);
    }
    throw error;
  }
}

async function main() {
  const [command, ...args] = process.argv.slice(2);

  if (!command) {
    fail('Missing command. Use: add, list, done, or delete.');
  }

  switch (command) {
    case 'add':
      await handleAdd(args);
      break;
    case 'list':
      await handleList();
      break;
    case 'done':
      await handleDone(args);
      break;
    case 'delete':
      await handleDelete(args);
      break;
    default:
      console.error(`Error: Unknown command "${command}".`);
      printUsage();
      process.exit(1);
  }
}

main().catch((error) => {
  if (error && error.code === 'TASK_NOT_FOUND') {
    fail(error.message);
  }
  const message = error && error.message ? error.message : 'An unexpected error occurred.';
  console.error(`Error: ${message}`);
  process.exit(1);
});
