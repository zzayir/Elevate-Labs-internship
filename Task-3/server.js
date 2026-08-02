const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Request logger middleware
app.use((req, res, next) => {
  const start = Date.now();
  res.on('finish', () => {
    const duration = Date.now() - start;
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.originalUrl} -> ${res.statusCode} (${duration}ms)`);
  });
  next();
});

// Serve static frontend files from 'public' directory
app.use(express.static(path.join(__dirname, 'public')));

// Initial seed data for in-memory store
const initialBooks = [
  { id: 1, title: 'The Great Gatsby', author: 'F. Scott Fitzgerald', year: 1925 },
  { id: 2, title: '1984', author: 'George Orwell', year: 1949 },
  { id: 3, title: 'To Kill a Mockingbird', author: 'Harper Lee', year: 1960 }
];

let books = JSON.parse(JSON.stringify(initialBooks));
let nextId = 4;

// Helper: Find index by ID
const findBookIndex = (id) => books.findIndex((b) => b.id === Number(id));

/* ==========================================================================
   REST API Endpoints
   ========================================================================== */

/**
 * @route   GET /books
 * @desc    Get all books (supports optional ?search= query)
 * @access  Public
 */
app.get('/books', (req, res) => {
  const { search } = req.query;
  if (search) {
    const query = search.toLowerCase();
    const filtered = books.filter(
      (b) => b.title.toLowerCase().includes(query) || b.author.toLowerCase().includes(query)
    );
    return res.status(200).json({
      success: true,
      count: filtered.length,
      data: filtered
    });
  }

  res.status(200).json({
    success: true,
    count: books.length,
    data: books
  });
});

/**
 * @route   GET /books/:id
 * @desc    Get a single book by ID
 * @access  Public
 */
app.get('/books/:id', (req, res) => {
  const id = Number(req.params.id);
  if (isNaN(id)) {
    return res.status(400).json({
      success: false,
      message: 'Invalid book ID format. ID must be a number.'
    });
  }

  const book = books.find((b) => b.id === id);
  if (!book) {
    return res.status(404).json({
      success: false,
      message: `Book with ID ${id} not found.`
    });
  }

  res.status(200).json({
    success: true,
    data: book
  });
});

/**
 * @route   POST /books
 * @desc    Add a new book
 * @access  Public
 */
app.post('/books', (req, res) => {
  const { title, author, year } = req.body;

  // Validation
  if (!title || typeof title !== 'string' || !title.trim()) {
    return res.status(400).json({
      success: false,
      message: 'Validation Error: Title is required and must be a non-empty string.'
    });
  }

  if (!author || typeof author !== 'string' || !author.trim()) {
    return res.status(400).json({
      success: false,
      message: 'Validation Error: Author is required and must be a non-empty string.'
    });
  }

  const newBook = {
    id: nextId++,
    title: title.trim(),
    author: author.trim(),
    year: year ? Number(year) : null
  };

  books.push(newBook);

  res.status(201).json({
    success: true,
    message: 'Book created successfully.',
    data: newBook
  });
});

/**
 * @route   PUT /books/:id
 * @desc    Update a book by ID
 * @access  Public
 */
app.put('/books/:id', (req, res) => {
  const id = Number(req.params.id);
  if (isNaN(id)) {
    return res.status(400).json({
      success: false,
      message: 'Invalid book ID format. ID must be a number.'
    });
  }

  const index = findBookIndex(id);
  if (index === -1) {
    return res.status(404).json({
      success: false,
      message: `Book with ID ${id} not found.`
    });
  }

  const { title, author, year } = req.body;

  // Validation if fields are provided
  if (title !== undefined && (!title || typeof title !== 'string' || !title.trim())) {
    return res.status(400).json({
      success: false,
      message: 'Validation Error: Title must be a non-empty string.'
    });
  }

  if (author !== undefined && (!author || typeof author !== 'string' || !author.trim())) {
    return res.status(400).json({
      success: false,
      message: 'Validation Error: Author must be a non-empty string.'
    });
  }

  // Update existing book properties
  books[index] = {
    ...books[index],
    ...(title && { title: title.trim() }),
    ...(author && { author: author.trim() }),
    ...(year !== undefined && { year: Number(year) })
  };

  res.status(200).json({
    success: true,
    message: `Book with ID ${id} updated successfully.`,
    data: books[index]
  });
});

/**
 * @route   DELETE /books/:id
 * @desc    Delete a book by ID
 * @access  Public
 */
app.delete('/books/:id', (req, res) => {
  const id = Number(req.params.id);
  if (isNaN(id)) {
    return res.status(400).json({
      success: false,
      message: 'Invalid book ID format. ID must be a number.'
    });
  }

  const index = findBookIndex(id);
  if (index === -1) {
    return res.status(404).json({
      success: false,
      message: `Book with ID ${id} not found.`
    });
  }

  const deletedBook = books.splice(index, 1)[0];

  res.status(200).json({
    success: true,
    message: `Book with ID ${id} deleted successfully.`,
    data: deletedBook
  });
});

/**
 * @route   POST /books/reset
 * @desc    Reset data to initial state (for testing/demo purposes)
 * @access  Public
 */
app.post('/api/reset', (req, res) => {
  books = JSON.parse(JSON.stringify(initialBooks));
  nextId = 4;
  res.status(200).json({
    success: true,
    message: 'Data reset to initial state successfully.',
    data: books
  });
});

/* ==========================================================================
   Error Handlers
   ========================================================================== */

// 404 Route Not Found
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Cannot ${req.method} ${req.originalUrl} - Route not found.`
  });
});

// Centralized Error Handler
app.use((err, req, res, next) => {
  console.error('Unhandled Server Error:', err);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || 'Internal Server Error'
  });
});

// Start Server if executed directly
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`====================================================`);
    console.log(`🚀 Task 3 Books REST API Server running on port ${PORT}`);
    console.log(`🌐 Visual Tester: http://localhost:${PORT}`);
    console.log(`📚 API Base URL:  http://localhost:${PORT}/books`);
    console.log(`====================================================`);
  });
}

module.exports = app;
