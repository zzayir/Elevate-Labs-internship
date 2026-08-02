const API_BASE = '/books';

// DOM Elements
const booksTbody = document.getElementById('books-tbody');
const bookCountEl = document.getElementById('book-count');
const searchInput = document.getElementById('search-input');
const formCreateBook = document.getElementById('form-create-book');
const formUpdateBook = document.getElementById('form-update-book');

const jsonResponseCode = document.getElementById('json-response-code');
const responseStatusBadge = document.getElementById('response-status-badge');
const responseTimeEl = document.getElementById('response-time');

const modalUpdate = document.getElementById('modal-update');
const editBookIdDisplay = document.getElementById('edit-book-id-display');
const editIdInput = document.getElementById('edit-id');
const editTitleInput = document.getElementById('edit-title');
const editAuthorInput = document.getElementById('edit-author');
const editYearInput = document.getElementById('edit-year');

const btnCloseModal = document.getElementById('btn-close-modal');
const btnCancelModal = document.getElementById('btn-cancel-modal');
const btnReset = document.getElementById('btn-reset');
const btnRefresh = document.getElementById('btn-refresh');

const modalQA = document.getElementById('modal-qa');
const btnInterviewModal = document.getElementById('btn-interview-modal');
const btnCloseQAModal = document.getElementById('btn-close-qa-modal');
const qaContent = document.getElementById('qa-content');

// Quick Endpoints
const btnQuickGetAll = document.getElementById('btn-quick-get-all');
const btnQuickGet1 = document.getElementById('btn-quick-get-1');
const btnQuickGet404 = document.getElementById('btn-quick-get-404');
const btnQuickPost400 = document.getElementById('btn-quick-post-400');

// Interview Q&A Data
const interviewQAData = [
  {
    q: "1. What is REST?",
    a: "REST (Representational State Transfer) is an architectural style for designing networked applications. It relies on a stateless, client-server communications protocol—almost always HTTP. Resources are identified by URIs and manipulated using standard HTTP methods."
  },
  {
    q: "2. What are HTTP methods and their use?",
    a: "HTTP methods indicate the desired action to be performed on a resource:\n- GET: Retrieve resource data.\n- POST: Create a new resource.\n- PUT: Replace/update an existing resource.\n- DELETE: Remove a resource.\n- PATCH: Partially modify a resource."
  },
  {
    q: "3. How do you handle routes in Express?",
    a: "In Express, routes are defined using method calls on the application instance (e.g. app.get(), app.post(), app.put(), app.delete()) specifying a path pattern and a callback handler function (req, res)."
  },
  {
    q: "4. What is middleware in Express?",
    a: "Middleware functions are functions that have access to the request object (req), response object (res), and the next middleware function (next) in the application's request-response cycle. They can execute code, modify request/response objects, end requests, or call next()."
  },
  {
    q: "5. How do you parse JSON in Express?",
    a: "Express provides built-in body parsing middleware: app.use(express.json()). This middleware parses incoming HTTP requests with JSON payloads and exposes the formatted data on req.body."
  },
  {
    q: "6. What status codes do you use for CRUD?",
    a: "- 200 OK: Standard response for successful GET, PUT, or DELETE.\n- 201 Created: Successful POST request.\n- 204 No Content: Successful deletion with no return body.\n- 400 Bad Request: Client sent invalid payload/validation failed.\n- 404 Not Found: Resource or endpoint does not exist.\n- 500 Internal Server Error: Server error."
  },
  {
    q: "7. How would you handle errors in Express?",
    a: "Errors are handled using centralized error middleware with four arguments: (err, req, res, next). Unhandled errors or next(err) calls automatically route to this error handler to respond with structured JSON error messages."
  },
  {
    q: "8. What is CORS?",
    a: "CORS (Cross-Origin Resource Sharing) is a browser security feature that restricts web applications from making requests to a domain different from the one that served the app. Express uses the 'cors' middleware package to allow cross-origin requests."
  },
  {
    q: "9. Explain request and response objects in Express.",
    a: "- Request (req): Represents the HTTP request, containing query params (req.query), route params (req.params), request body (req.body), headers (req.headers), etc.\n- Response (res): Represents the HTTP response used to send data back to the client via methods like res.json(), res.status(), res.send(), and res.sendFile()."
  },
  {
    q: "10. How do you test API endpoints?",
    a: "API endpoints are tested using API clients like Postman, Insomnia, or cURL for manual inspection, and automated testing frameworks like Supertest, Jest, or Node's native test runner (node --test) for continuous integration testing."
  }
];

// Helper: Toast Notifications
function showToast(message, type = 'success') {
  const toastContainer = document.getElementById('toast-container');
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.textContent = message;
  toastContainer.appendChild(toast);
  setTimeout(() => {
    toast.remove();
  }, 3500);
}

// Helper: Inspect API Call
async function executeApiCall(url, options = {}) {
  const startTime = performance.now();
  try {
    const response = await fetch(url, {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers
      },
      ...options
    });
    
    const endTime = performance.now();
    const duration = Math.round(endTime - startTime);
    const data = await response.json();

    // Update Inspector
    responseStatusBadge.textContent = `${response.status} ${response.statusText || ''}`;
    responseStatusBadge.className = 'status-pill ' + (response.ok ? 'status-success' : 'status-error');
    responseTimeEl.textContent = `${duration} ms`;
    jsonResponseCode.textContent = JSON.stringify(data, null, 2);

    return { ok: response.ok, status: response.status, data };
  } catch (error) {
    const endTime = performance.now();
    const duration = Math.round(endTime - startTime);
    responseStatusBadge.textContent = 'FETCH ERROR';
    responseStatusBadge.className = 'status-pill status-error';
    responseTimeEl.textContent = `${duration} ms`;
    jsonResponseCode.textContent = JSON.stringify({ error: error.message }, null, 2);
    showToast(`API Call Error: ${error.message}`, 'error');
    return { ok: false, data: null };
  }
}

// Render Books in Table
async function loadBooks(query = '') {
  const url = query ? `${API_BASE}?search=${encodeURIComponent(query)}` : API_BASE;
  const result = await executeApiCall(url);

  if (result.ok && result.data && Array.isArray(result.data.data)) {
    const books = result.data.data;
    bookCountEl.textContent = books.length;

    if (books.length === 0) {
      booksTbody.innerHTML = `<tr><td colspan="5" style="text-align: center; color: var(--text-muted); padding: 2rem;">No books found in store.</td></tr>`;
      return;
    }

    booksTbody.innerHTML = books.map(book => `
      <tr>
        <td><strong>#${book.id}</strong></td>
        <td>${escapeHtml(book.title)}</td>
        <td>${escapeHtml(book.author)}</td>
        <td>${book.year || '<span style="color: var(--text-muted)">N/A</span>'}</td>
        <td>
          <div class="actions-cell">
            <button class="btn btn-sm btn-outline" onclick="openEditModal(${book.id}, '${escapeQuote(book.title)}', '${escapeQuote(book.author)}', ${book.year || 'null'})">
              ✏️ Edit
            </button>
            <button class="btn btn-sm btn-danger" onclick="deleteBook(${book.id})">
              🗑️ Delete
            </button>
          </div>
        </td>
      </tr>
    `).join('');
  }
}

// Escape strings for HTML safety
function escapeHtml(str) {
  if (!str) return '';
  return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function escapeQuote(str) {
  if (!str) return '';
  return str.replace(/'/g, "\\'").replace(/"/g, '&quot;');
}

// Add Book
formCreateBook.addEventListener('submit', async (e) => {
  e.preventDefault();
  const title = document.getElementById('create-title').value.trim();
  const author = document.getElementById('create-author').value.trim();
  const year = document.getElementById('create-year').value;

  const result = await executeApiCall(API_BASE, {
    method: 'POST',
    body: JSON.stringify({ title, author, year: year ? Number(year) : undefined })
  });

  if (result.ok) {
    showToast('Book added successfully!', 'success');
    formCreateBook.reset();
    loadBooks(searchInput.value.trim());
  } else {
    showToast(result.data?.message || 'Failed to create book', 'error');
  }
});

// Open Edit Modal
window.openEditModal = function(id, title, author, year) {
  editBookIdDisplay.textContent = id;
  editIdInput.value = id;
  editTitleInput.value = title;
  editAuthorInput.value = author;
  editYearInput.value = year !== null ? year : '';
  modalUpdate.classList.add('active');
};

// Close Edit Modal
function closeEditModal() {
  modalUpdate.classList.remove('active');
}
btnCloseModal.addEventListener('click', closeEditModal);
btnCancelModal.addEventListener('click', closeEditModal);

// Submit Update
formUpdateBook.addEventListener('submit', async (e) => {
  e.preventDefault();
  const id = editIdInput.value;
  const title = editTitleInput.value.trim();
  const author = editAuthorInput.value.trim();
  const year = editYearInput.value;

  const result = await executeApiCall(`${API_BASE}/${id}`, {
    method: 'PUT',
    body: JSON.stringify({ title, author, year: year ? Number(year) : null })
  });

  if (result.ok) {
    showToast(`Book #${id} updated!`, 'success');
    closeEditModal();
    loadBooks(searchInput.value.trim());
  } else {
    showToast(result.data?.message || 'Failed to update book', 'error');
  }
});

// Delete Book
window.deleteBook = async function(id) {
  if (!confirm(`Are you sure you want to delete Book #${id}?`)) return;

  const result = await executeApiCall(`${API_BASE}/${id}`, {
    method: 'DELETE'
  });

  if (result.ok) {
    showToast(`Book #${id} deleted!`, 'success');
    loadBooks(searchInput.value.trim());
  } else {
    showToast(result.data?.message || 'Failed to delete book', 'error');
  }
};

// Reset Data
btnReset.addEventListener('click', async () => {
  const result = await executeApiCall('/api/reset', { method: 'POST' });
  if (result.ok) {
    showToast('Data reset to initial seed state!', 'success');
    loadBooks();
  }
});

// Search input listener
let searchTimeout;
searchInput.addEventListener('input', (e) => {
  clearTimeout(searchTimeout);
  searchTimeout = setTimeout(() => {
    loadBooks(e.target.value.trim());
  }, 250);
});

// Refresh button
btnRefresh.addEventListener('click', () => loadBooks(searchInput.value.trim()));

// Quick Endpoint Buttons
btnQuickGetAll.addEventListener('click', () => executeApiCall('/books'));
btnQuickGet1.addEventListener('click', () => executeApiCall('/books/1'));
btnQuickGet404.addEventListener('click', () => executeApiCall('/books/999'));
btnQuickPost400.addEventListener('click', () => executeApiCall('/books', {
  method: 'POST',
  body: JSON.stringify({ author: 'Author Only No Title' })
}));

// Interview QA Modal
function renderQA() {
  qaContent.innerHTML = interviewQAData.map(item => `
    <div class="qa-item">
      <h4>${escapeHtml(item.q)}</h4>
      <p style="white-space: pre-line;">${escapeHtml(item.a)}</p>
    </div>
  `).join('');
}

btnInterviewModal.addEventListener('click', (e) => {
  e.preventDefault();
  renderQA();
  modalQA.classList.add('active');
});

btnCloseQAModal.addEventListener('click', () => {
  modalQA.classList.remove('active');
});

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
  loadBooks();
});
