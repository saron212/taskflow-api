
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
├── screenshot/
├── src/
│   └── server.js
├── week1/
│   └── labs/
│       ├── fetch-todos.js
│       └── week1-network.md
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

## Author

Saron Anbesaw
