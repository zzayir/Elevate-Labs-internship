# Task 3: Express REST API Interview Questions & Answers

This document provides clear, in-depth explanations and code examples for the 10 interview questions covering Node.js, Express, REST architectural concepts, HTTP protocol, middleware, and API testing.

---

### 1. What is REST?
**Answer:**
**REST** stands for **Representational State Transfer**. It is a set of architectural principles and constraints used for designing web APIs. 
Key properties of RESTful APIs include:
- **Statelessness**: Every HTTP request from a client contains all the information the server needs to fulfill it. The server does not store client context across requests.
- **Client-Server Separation**: The user interface (client) and data storage/logic (server) are independent.
- **Resource-Based**: Everything is treated as a resource identified by a unique URL endpoint (e.g., `/books`, `/users/42`).
- **Standard HTTP Interfaces**: Operates over HTTP using standard HTTP methods (`GET`, `POST`, `PUT`, `DELETE`).
- **JSON Format**: Data is commonly transferred in JSON format.

---

### 2. What are HTTP methods and their use?
**Answer:**
HTTP methods specify the operation to be performed on a target resource:
- **`GET`**: Retrieves data from the server without modifying state (Safe & Idempotent). *Example: `GET /books`*
- **`POST`**: Submits data to create a new resource on the server (Non-Idempotent). *Example: `POST /books`*
- **`PUT`**: Updates or replaces an existing resource entirely or creates it if it doesn't exist (Idempotent). *Example: `PUT /books/1`*
- **`DELETE`**: Removes a resource from the server (Idempotent). *Example: `DELETE /books/1`*
- **`PATCH`**: Partially modifies an existing resource (Non-Idempotent/Idempotent depending on implementation).

---

### 3. How do you handle routes in Express?
**Answer:**
Routing determines how an Express application responds to a client request for a specific endpoint (URI) and HTTP method. 
In Express, routes are defined using app methods:

```javascript
const express = require('express');
const app = express();

// GET Route
app.get('/books', (req, res) => {
  res.json({ message: 'Fetch all books' });
});

// POST Route
app.post('/books', (req, res) => {
  res.status(201).json({ message: 'Book created' });
});

// Route with dynamic route parameter
app.get('/books/:id', (req, res) => {
  const bookId = req.params.id;
  res.json({ id: bookId });
});
```

---

### 4. What is middleware in Express?
**Answer:**
Middleware functions are functions that execute during the Request-Response cycle. They have access to:
1. `req`: The HTTP request object.
2. `res`: The HTTP response object.
3. `next`: The function to call the next middleware in line.

**Uses of middleware:**
- Execute custom code (e.g., logging request timestamp).
- Modify `req` and `res` objects (e.g., attach logged-in user data).
- End the request-response cycle early (e.g., authentication checks).
- Call `next()` to pass control to the next handler.

```javascript
// Example: Custom Logger Middleware
const loggerMiddleware = (req, res, next) => {
  console.log(`${req.method} request made to ${req.url}`);
  next(); // Pass control to next handler
};

app.use(loggerMiddleware);
```

---

### 5. How do you parse JSON in Express?
**Answer:**
In modern Express (v4.16+), JSON parsing is built-in using `express.json()`. This middleware parses incoming requests with JSON payloads (when `Content-Type: application/json` is sent) and populates `req.body` with the parsed object.

```javascript
const express = require('express');
const app = express();

// Enable JSON parsing middleware
app.use(express.json());

app.post('/books', (req, res) => {
  const { title, author } = req.body; // Accessible after parsing
  console.log(title, author);
  res.status(201).json({ success: true, data: req.body });
});
```

---

### 6. What status codes do you use for CRUD?
**Answer:**
Standard HTTP response status codes express the outcome of a request:

| Operation | Success Code | Description | Error Codes |
| :--- | :--- | :--- | :--- |
| **CREATE (POST)** | `201 Created` | Resource was created successfully. | `400 Bad Request` (Invalid input) |
| **READ (GET)** | `200 OK` | Data retrieved successfully. | `404 Not Found` (Missing resource) |
| **UPDATE (PUT/PATCH)** | `200 OK` | Resource was updated successfully. | `400 Bad Request`, `404 Not Found` |
| **DELETE (DELETE)** | `200 OK` / `204 No Content` | Resource deleted. | `404 Not Found` |

General error codes:
- `400 Bad Request`: Client error (missing or malformed JSON data).
- `401 Unauthorized`: Authentication required.
- `403 Forbidden`: Authenticated, but lacking permission.
- `404 Not Found`: Route or resource does not exist.
- `500 Internal Server Error`: Unhandled server exception.

---

### 7. How would you handle errors in Express?
**Answer:**
Express supports error-handling middleware. An error-handling middleware function takes **four arguments**: `(err, req, res, next)`.

```javascript
// 1. Handling 404 Not Found routes
app.use((req, res, next) => {
  res.status(404).json({ success: false, message: 'Route not found' });
});

// 2. Centralized Global Error Handler
app.use((err, req, res, next) => {
  console.error('Server error:', err.stack);
  res.status(err.status || 500).json({
    success: false,
    error: err.message || 'Internal Server Error'
  });
});
```

---

### 8. What is CORS?
**Answer:**
**CORS** stands for **Cross-Origin Resource Sharing**. It is a browser security mechanism that prevents web pages from making HTTP requests to a domain different from the domain that served the original web page.

In Express, cross-origin access is enabled using the `cors` package:

```javascript
const cors = require('cors');
app.use(cors()); // Allows all origins to access API endpoints
```

---

### 9. Explain request and response objects in Express.
**Answer:**
- **Request (`req`)**: Represents the incoming HTTP request.
  - `req.body`: Contains parsed JSON payload sent by the client.
  - `req.params`: Route parameters (e.g. `/books/:id` -> `req.params.id`).
  - `req.query`: URL query string parameters (e.g. `/books?search=gatsby` -> `req.query.search`).
  - `req.headers`: Request HTTP headers (e.g. `Authorization`, `Content-Type`).

- **Response (`res`)**: Represents the HTTP response sent back to the client.
  - `res.status(code)`: Sets the HTTP status code (e.g. `res.status(201)`).
  - `res.json(body)`: Sends a JSON response with header `Content-Type: application/json`.
  - `res.send(body)`: Sends text/HTML/buffer response.
  - `res.sendFile(path)`: Serves a physical file.

---

### 10. How do you test API endpoints?
**Answer:**
API endpoints are tested using two main approaches:
1. **Manual Testing**:
   - **Postman / Insomnia**: GUI tools to send requests (`GET`, `POST`, `PUT`, `DELETE`), inspect headers, parameters, and response bodies.
   - **cURL**: Command-line utility to test endpoints from the terminal.
   - **Browser / Web Dashboard**: Front-end applications that consume the API.

2. **Automated Testing**:
   - Frameworks like **Supertest**, **Jest**, or Node's native test runner (`node:test`) programmatically send HTTP requests to the Express server and assert expected status codes, data types, and payloads.

```bash
# Executing automated tests in this project:
npm test
```
