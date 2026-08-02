# Task 3: Books REST API using Node.js and Express

A lightweight REST API to manage a list of books stored in memory, built using **Node.js** and **Express**.

Includes CRUD operations, input validation, centralized error handling, custom logging, an interactive web UI dashboard, an automated test suite, an importable Postman collection, and answers to the 10 core interview questions.

---

## 🚀 Features

- **CRUD Operations**:
  - `GET /books` - Fetch all books (with optional `?search=` filter)
  - `GET /books/:id` - Fetch single book by numeric ID
  - `POST /books` - Add a new book (with title & author validation)
  - `PUT /books/:id` - Update an existing book by ID
  - `DELETE /books/:id` - Remove a book by ID
- **Interactive Web UI Studio**:
  - Live interactive testing environment hosted at `http://localhost:3000`.
  - Visual response inspector displaying HTTP status badges, timing in milliseconds, and syntax-highlighted JSON data.
- **Middleware**:
  - `express.json()` for JSON body parsing
  - `cors()` for Cross-Origin Resource Sharing
  - Custom request logging middleware with execution timer
  - Centralized 404 and error-handling middleware
- **Testing & Postman**:
  - Automated integration test suite (`npm test`)
  - Postman Collection (`Task3_Books_API.postman_collection.json`)
- **Interview Answers**:
  - Complete guide answering all 10 REST API interview questions ([INTERVIEW_QUESTIONS.md](INTERVIEW_QUESTIONS.md)).

---

## 🛠️ Quick Start

### 1. Install Dependencies
```bash
cd "Task 3"
npm install
```

### 2. Start Server
```bash
npm start
```
The server will start on port `3000`:
- **Web UI Studio**: [http://localhost:3000](http://localhost:3000)
- **API Endpoint**: [http://localhost:3000/books](http://localhost:3000/books)

### 3. Run Automated Tests
```bash
npm test
```

---

## 📚 API Reference

### 1. Get All Books
- **URL**: `/books`
- **Method**: `GET`
- **Query Params** *(optional)*: `search=gatsby`
- **Response**: `200 OK`
```json
{
  "success": true,
  "count": 3,
  "data": [
    { "id": 1, "title": "The Great Gatsby", "author": "F. Scott Fitzgerald", "year": 1925 },
    { "id": 2, "title": "1984", "author": "George Orwell", "year": 1949 },
    { "id": 3, "title": "To Kill a Mockingbird", "author": "Harper Lee", "year": 1960 }
  ]
}
```

---

### 2. Get Single Book
- **URL**: `/books/:id`
- **Method**: `GET`
- **Response**: `200 OK` or `404 Not Found`
```json
{
  "success": true,
  "data": { "id": 1, "title": "The Great Gatsby", "author": "F. Scott Fitzgerald", "year": 1925 }
}
```

---

### 3. Create a Book
- **URL**: `/books`
- **Method**: `POST`
- **Headers**: `Content-Type: application/json`
- **Request Body**:
```json
{
  "title": "Clean Code",
  "author": "Robert C. Martin",
  "year": 2008
}
```
- **Response**: `201 Created`
```json
{
  "success": true,
  "message": "Book created successfully.",
  "data": { "id": 4, "title": "Clean Code", "author": "Robert C. Martin", "year": 2008 }
}
```

---

### 4. Update a Book
- **URL**: `/books/:id`
- **Method**: `PUT`
- **Headers**: `Content-Type: application/json`
- **Request Body**:
```json
{
  "title": "Clean Code (2nd Edition)",
  "year": 2009
}
```
- **Response**: `200 OK` or `404 Not Found`

---

### 5. Delete a Book
- **URL**: `/books/:id`
- **Method**: `DELETE`
- **Response**: `200 OK`
```json
{
  "success": true,
  "message": "Book with ID 4 deleted successfully.",
  "data": { "id": 4, "title": "Clean Code", "author": "Robert C. Martin", "year": 2008 }
}
```

---

## 📮 Testing with Postman
1. Open Postman.
2. Click **Import** in the top left.
3. Select `Task3_Books_API.postman_collection.json` located in the `Task 3` folder.
4. Execute any of the pre-configured requests (`GET`, `POST`, `PUT`, `DELETE`).

---

## 🧠 Interview Questions
Refer to [INTERVIEW_QUESTIONS.md](INTERVIEW_QUESTIONS.md) for detailed explanations of all 10 interview questions covering REST, Express middleware, routing, CORS, HTTP status codes, and error handling.
