# Week 01: Network Investigation Notes

These notes explain what happens on the network when you call an HTTP API, using the TaskFlow API and the JSONPlaceholder todos API as examples.

## 1. What happens when a client sends an HTTP request?

A client (a browser, Postman, `fetch`, or `curl`) and a server exchange messages over HTTP:

1. **Resolve the address.** For a name like `localhost` or `jsonplaceholder.typicode.com`, DNS translates the host name into an IP address. `localhost` usually points to `127.0.0.1`, your own machine.
2. **Open a connection.** The client opens a TCP connection to the server's IP address and port (port `3000` for TaskFlow API, port `443` for HTTPS APIs).
3. **Send the request.** The client sends an HTTP request containing a method, a path, headers, and optionally a body.
4. **Server processes the request.** The server reads the method and URL, chooses what to do, and prepares a response.
5. **Send the response.** The server sends back a status code, headers, and usually a body (here, JSON).
6. **Close or reuse the connection.** The connection can be reused for more requests.

This request-then-response exchange is called the **HTTP request/response cycle**. HTTP is stateless: each request is handled on its own.

## 2. Parts of an HTTP request

- **Method:** what action the client wants. `GET` means "read this resource". Other common methods are `POST`, `PUT`, `PATCH`, and `DELETE`.
- **URL / path:** which resource is requested, for example `/` or `/health`. A query string like `?userId=1` can add extra parameters.
- **Headers:** key-value metadata, such as `Host`, `Accept: application/json`, or `Content-Type: application/json`.
- **Body:** optional data sent with the request (usually used with `POST` or `PUT`, not `GET`).

Example request line: `GET /health HTTP/1.1`

## 3. Parts of an HTTP response

- **Status code:** a three-digit number describing the outcome.
- **Headers:** metadata about the response. `Content-Type: application/json` tells the client how to read the body.
- **Body:** the actual data, for example `{ "status": "ok" }`.

What our server returns:

| Route | Status code | Response body |
|---|---|---|
| `GET /` | 200 OK | `{ "message": "Welcome to TaskFlow API", "status": "running" }` |
| `GET /health` | 200 OK | `{ "status": "ok" }` |
| Anything else | 404 Not Found | `{ "error": "Not found", "message": "..." }` |

## 4. HTTP status codes

Status codes are grouped by their first digit:

- **2xx (Success):** `200 OK` means the request succeeded. `201 Created` is common after creating a resource.
- **3xx (Redirection):** `301` or `302` tells the client to go to another URL.
- **4xx (Client error):** `400 Bad Request` for invalid input, `404 Not Found` for an unknown route, `401 Unauthorized` when authentication is missing.
- **5xx (Server error):** `500 Internal Server Error` means something failed on the server.

## 5. Why headers matter

Headers let the client and server agree on how to communicate. `Content-Type: application/json` tells the receiver that the body is JSON, so tools like Postman and `response.json()` can parse it correctly. Setting the right header is as important as setting the right status code.

## 6. JSON

JSON (JavaScript Object Notation) is a text format for structured data. `JSON.stringify()` turns a JavaScript object into a JSON string to send in a response, and `response.json()` turns a JSON response body back into a JavaScript object.

## 7. Investigating requests yourself

Start the server with `npm start`, then try:

- Open `http://localhost:3000/` in a browser or Postman.
- Open `http://localhost:3000/health`.
- Open `http://localhost:3000/unknown` to see the 404 response.
- Run `npm run test-api` to call all three routes from Node.js.
- Run `npm run fetch-todos` to call the public JSONPlaceholder API with `fetch`.

In Postman or your browser's Network tab, inspect the **status code**, **headers** (especially `Content-Type`), and **response body** for each request.

## 8. Common problems to check

- **Connection refused:** the server is not running, or it is listening on a different port.
- **404 on a route that exists:** check the method (`GET`) and the exact path (including spelling and trailing slashes).
- **Cannot parse response:** check that `Content-Type` is set and the body is valid JSON.
- **fetch fails for an external API:** check your internet connection and the API URL; `fetch` rejects on network failure, so catch the error.
