
# TaskFlow API

A simple REST API built using Node.js native HTTP module.

## Technologies Used

- Node.js
- JavaScript (ES Modules)
- Native HTTP module

## Features

- GET / - Returns a welcome message.
- GET /health - Checks server health.
- 404 - Returns a JSON error for unknown routes.

## Project Structure

```text
taskflow-api/
├── screenshots/
├── package.json
├── server.js
├── fetch.js
└── README.md
```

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

The server runs at:

http://localhost:3000

## Testing the API

Run the fetch script:

```bash
npm run test-api
```

## API Endpoints

| Method | Endpoint | Status |
|---|---|---|
| GET | / | 200 OK |
| GET | /health | 200 OK |
| GET | /unknown | 404 Not Found |

## Author

Saron Anbesaw
