const { test, before, after } = require('node:test');
const assert = require('node:assert');
const http = require('node:http');
const app = require('../server');

let server;
let baseUrl;

before(async () => {
  return new Promise((resolve) => {
    server = http.createServer(app);
    server.listen(0, () => {
      const port = server.address().port;
      baseUrl = `http://localhost:${port}`;
      console.log(`Test server running at ${baseUrl}`);
      resolve();
    });
  });
});

after(async () => {
  return new Promise((resolve) => {
    if (server) {
      server.close(() => resolve());
    } else {
      resolve();
    }
  });
});

// Helper for making JSON HTTP requests
async function request(method, path, body = null) {
  const url = `${baseUrl}${path}`;
  const options = {
    method,
    headers: {
      'Content-Type': 'application/json'
    }
  };

  if (body) {
    options.body = JSON.stringify(body);
  }

  const res = await fetch(url, options);
  const data = await res.json();
  return { status: res.status, ok: res.ok, data };
}

test('REST API Test Suite', async (t) => {
  
  await t.test('POST /api/reset - Should reset data to initial seed state', async () => {
    const res = await request('POST', '/api/reset');
    assert.strictEqual(res.status, 200);
    assert.strictEqual(res.data.success, true);
    assert.strictEqual(res.data.data.length, 3);
  });

  await t.test('GET /books - Should return list of all books', async () => {
    const res = await request('GET', '/books');
    assert.strictEqual(res.status, 200);
    assert.strictEqual(res.data.success, true);
    assert.strictEqual(Array.isArray(res.data.data), true);
    assert.strictEqual(res.data.data.length, 3);
  });

  await t.test('GET /books?search=gatsby - Should filter books by title/author', async () => {
    const res = await request('GET', '/books?search=gatsby');
    assert.strictEqual(res.status, 200);
    assert.strictEqual(res.data.count, 1);
    assert.strictEqual(res.data.data[0].title, 'The Great Gatsby');
  });

  await t.test('GET /books/:id - Should return single book by valid ID', async () => {
    const res = await request('GET', '/books/1');
    assert.strictEqual(res.status, 200);
    assert.strictEqual(res.data.success, true);
    assert.strictEqual(res.data.data.id, 1);
    assert.strictEqual(res.data.data.title, 'The Great Gatsby');
  });

  await t.test('GET /books/:id - Should return 404 for non-existent ID', async () => {
    const res = await request('GET', '/books/999');
    assert.strictEqual(res.status, 404);
    assert.strictEqual(res.data.success, false);
    assert.match(res.data.message, /not found/i);
  });

  await t.test('GET /books/:id - Should return 400 for non-numeric ID', async () => {
    const res = await request('GET', '/books/invalid-id');
    assert.strictEqual(res.status, 400);
    assert.strictEqual(res.data.success, false);
  });

  await t.test('POST /books - Should create a new book with valid payload', async () => {
    const newBook = {
      title: 'Pragmatic Programmer',
      author: 'Andy Hunt & Dave Thomas',
      year: 1999
    };
    const res = await request('POST', '/books', newBook);
    assert.strictEqual(res.status, 201);
    assert.strictEqual(res.data.success, true);
    assert.strictEqual(res.data.data.id, 4);
    assert.strictEqual(res.data.data.title, 'Pragmatic Programmer');
    assert.strictEqual(res.data.data.author, 'Andy Hunt & Dave Thomas');
  });

  await t.test('POST /books - Should return 400 if title is missing', async () => {
    const invalidBook = { author: 'No Title Author' };
    const res = await request('POST', '/books', invalidBook);
    assert.strictEqual(res.status, 400);
    assert.strictEqual(res.data.success, false);
    assert.match(res.data.message, /Title is required/i);
  });

  await t.test('POST /books - Should return 400 if author is missing', async () => {
    const invalidBook = { title: 'Title Only' };
    const res = await request('POST', '/books', invalidBook);
    assert.strictEqual(res.status, 400);
    assert.strictEqual(res.data.success, false);
    assert.match(res.data.message, /Author is required/i);
  });

  await t.test('PUT /books/:id - Should update existing book details', async () => {
    const updatePayload = {
      title: '1984 (Special Edition)',
      year: 1950
    };
    const res = await request('PUT', '/books/2', updatePayload);
    assert.strictEqual(res.status, 200);
    assert.strictEqual(res.data.success, true);
    assert.strictEqual(res.data.data.title, '1984 (Special Edition)');
    assert.strictEqual(res.data.data.author, 'George Orwell'); // Unchanged
    assert.strictEqual(res.data.data.year, 1950);
  });

  await t.test('PUT /books/:id - Should return 404 for updating non-existent ID', async () => {
    const res = await request('PUT', '/books/888', { title: 'Ghost Book' });
    assert.strictEqual(res.status, 404);
    assert.strictEqual(res.data.success, false);
  });

  await t.test('DELETE /books/:id - Should delete a book by ID', async () => {
    const res = await request('DELETE', '/books/3');
    assert.strictEqual(res.status, 200);
    assert.strictEqual(res.data.success, true);
    assert.strictEqual(res.data.data.id, 3);

    // Verify deletion
    const getRes = await request('GET', '/books/3');
    assert.strictEqual(getRes.status, 404);
  });

  await t.test('DELETE /books/:id - Should return 404 for deleting non-existent ID', async () => {
    const res = await request('DELETE', '/books/3');
    assert.strictEqual(res.status, 404);
    assert.strictEqual(res.data.success, false);
  });

  await t.test('Unknown Route - Should return 404', async () => {
    const res = await request('GET', '/unknown-endpoint');
    assert.strictEqual(res.status, 404);
    assert.strictEqual(res.data.success, false);
  });
});
