
# TaskFlow API

A simple REST API built using Node.js native HTTP module.

## Technologies Used

- Node.js
- JavaScript (ES Modules)
- Native HTTP module
- Built-in `fetch` API

## Features

- GET / - Returns a welcome message and running status.
- GET /health - Returns `{ "status": "ok" }`.
- 404 - Returns a JSON error for unknown routes.

## Project Structure

```text
taskflow-api/
├── cli/
│   ├── index.js
│   └── taskStore.js
├── data/
│   └── tasks.json        (created locally when the CLI runs)
├── screenshot/
├── src/
│   ├── server.js
│   └── utils/
│       ├── jsonUtils.js
│       └── taskHelpers.js
├── week1/
│   └── labs/
│       ├── fetch-todos.js
│       └── week1-network.md
├── .gitignore
├── package.json
├── package-lock.json
├── fetch.js
└── README.md
```

## Prerequisites

Installed versions used for this project:

- Node.js v26.15.0
- npm 11.21.3

## Installation

Clone the repository:

```bash
git clone https://github.com/saron212/taskflow-api.git
```

Enter the project directory:

```bash
cd taskflow-api
```

## Running the Server

```bash
npm start
```

For development with automatic restarts:

```bash
npm run dev
```

The server runs at:

http://localhost:3000

## Testing the API

With the server running, test the local routes:

```bash
npm run test-api
```

Fetch public todos from JSONPlaceholder:

```bash
npm run fetch-todos
```

## API Endpoints

| Method | Endpoint | Status |
|---|---|---|
| GET | / | 200 OK |
| GET | /health | 200 OK |
| GET | /unknown | 404 Not Found |

All responses use `Content-Type: application/json`.

### Example JSON responses

**GET /** (200 OK)

```json
{
  "message": "Welcome to TaskFlow API",
  "status": "running"
}
```

**GET /health** (200 OK)

```json
{
  "status": "ok"
}
```

**GET /unknown** (404 Not Found)

```json
{
  "error": "Not found",
  "message": "Cannot GET /unknown. Try GET / or GET /health."
}
```

## Week 01 Labs

- `week1/labs/fetch-todos.js` - uses `fetch` to retrieve and print todos from a public JSON API.
- `week1/labs/week1-network.md` - beginner-friendly notes on HTTP requests, responses, status codes, and headers.

## TaskFlow CLI

The TaskFlow CLI is a small command-line task manager that stores tasks in a local JSON file. It lets you add tasks, list them, mark them as done, and delete them. The CLI uses shared helper functions and async file utilities so the logic is simple and reusable.

Task data is stored locally in `data/tasks.json` (created automatically on first run). This file is ignored by Git so local task data is not committed.

### Commands

Add a task:

```bash
npm run cli -- add "Write report"
```

List tasks:

```bash
npm run cli -- list
```

Mark a task as done:

```bash
npm run cli -- done <id>
```

Delete a task:

```bash
npm run cli -- delete <id>
```

### Where data is stored

- File: `data/tasks.json`
- Format: a JSON array of task objects with `id`, `title`, `status`, `priority`, and `createdAt` (ISO date string).

### Why `fs/promises` and async file operations?

The CLI uses `fs/promises` with `async/await` so file reads and writes are non-blocking and easy to follow. This keeps the code readable while handling real file I/O safely.

### How safe writes work

When saving tasks, the CLI writes the new JSON to a temporary file first, then renames that temp file to `data/tasks.json`. Renaming is atomic on the same filesystem, so if the process crashes mid-write the original file is not left half-written/corrupted.

### Invalid command examples

Missing title (exits with code 1):

```bash
npm run cli -- add
# Error: Task title is required. Example: npm run cli -- add "Write report"
```

Unknown command (exits with code 1):

```bash
npm run cli -- nope
# Error: Unknown command "nope".
# Usage:
#   npm run cli -- add "Task title"
#   npm run cli -- list
#   npm run cli -- done <id>
#   npm run cli -- delete <id>
```

Unknown task ID (exits with code 1):

```bash
npm run cli -- done missing-id
# Error: No task found with ID "missing-id". Run "npm run cli -- list" to see available IDs.
```

## Author

Saron Anbesaw
