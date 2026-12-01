// Practice 11: Deployed RESTful Express Application (built on Practice 9 & 10)

// Import the Express framework
const express = require('express');

// Initialize the Express application
const app = express();

// Use the cloud platform's assigned PORT, falling back to 3000 locally
const PORT = process.env.PORT || 3000;

// Middleware to parse incoming JSON request bodies
app.use(express.json());

/**
 * GET /
 * Landing page so visiting the deployed root URL shows a live status page
 * and lets you verify the API endpoints directly in the browser.
 */
app.get('/', (req, res) => {
  res.send(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Express App — Live Deployment</title>
  <style>
    body {
      font-family: system-ui, -apple-system, Segoe UI, Roboto, sans-serif;
      max-width: 640px;
      margin: 48px auto;
      padding: 0 20px;
      color: #1f2937;
      background: #f9fafb;
    }
    .card {
      background: #ffffff;
      border: 1px solid #e5e7eb;
      border-radius: 12px;
      padding: 24px;
      box-shadow: 0 1px 3px rgba(0, 0, 0, 0.06);
    }
    .badge {
      display: inline-block;
      background: #dcfce7;
      color: #166534;
      font-weight: 600;
      font-size: 0.85rem;
      padding: 4px 10px;
      border-radius: 999px;
      margin-bottom: 12px;
    }
    h1 { margin: 0 0 8px; font-size: 1.6rem; }
    p { color: #4b5563; line-height: 1.5; }
    code {
      background: #f3f4f6;
      padding: 2px 6px;
      border-radius: 4px;
      font-size: 0.9rem;
    }
    ul { padding-left: 20px; line-height: 1.8; }
    a { color: #2563eb; text-decoration: none; }
    a:hover { text-decoration: underline; }
    .test-box {
      margin-top: 20px;
      padding-top: 16px;
      border-top: 1px solid #e5e7eb;
    }
    input, button {
      font: inherit;
      padding: 8px 12px;
      border-radius: 6px;
      border: 1px solid #d1d5db;
    }
    input { width: 100%; box-sizing: border-box; margin-bottom: 10px; }
    button {
      background: #2563eb;
      color: #ffffff;
      border: none;
      cursor: pointer;
      font-weight: 600;
    }
    button:hover { background: #1d4ed8; }
    pre {
      background: #111827;
      color: #e5e7eb;
      padding: 12px;
      border-radius: 8px;
      overflow-x: auto;
      font-size: 0.85rem;
    }
  </style>
</head>
<body>
  <div class="card">
    <span class="badge">● Live &amp; Running</span>
    <h1>Node.js + Express Application</h1>
    <p>Practice 11 deployment is active and serving requests.</p>

    <h3>Available Endpoints</h3>
    <ul>
      <li><code>GET</code> <a href="/api/message">/api/message</a> — Returns a welcome JSON message</li>
      <li><code>POST</code> <code>/api/notes</code> — Accepts <code>{ "name", "note" }</code> JSON</li>
    </ul>

    <div class="test-box">
      <h3>Test POST /api/notes</h3>
      <form id="noteForm">
        <input id="name" placeholder="Your name" required />
        <input id="note" placeholder="Enter a note..." required />
        <button type="submit">Send Note</button>
      </form>
      <pre id="output">Response will appear here...</pre>
    </div>
  </div>
  <script>
    document.getElementById('noteForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      const name = document.getElementById('name').value;
      const note = document.getElementById('note').value;
      const res = await fetch('/api/notes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, note })
      });
      const data = await res.json();
      document.getElementById('output').textContent = JSON.stringify(data, null, 2);
    });
  </script>
</body>
</html>`);
});

/**
 * GET /api/message
 * Returns a JSON response with a welcome message from the Express API.
 */
app.get('/api/message', (req, res) => {
  res.json({ message: 'Hello from your first Express API!' });
});

/**
 * POST /api/notes
 * Accepts a JSON body containing 'name' and 'note', validates that both
 * fields are present, and returns a 201 confirmation message with the data.
 */
app.post('/api/notes', (req, res) => {
  const { name, note } = req.body;

  // Validate that both name and note are provided
  if (!name || !note) {
    return res.status(400).json({ error: 'Both name and note are required.' });
  }

  // Return 201 Created status with confirmation message and submitted data
  res.status(201).json({ message: 'Note received!', data: { name, note } });
});

// Start the server when run directly (Render, AWS Elastic Beanstalk, or local)
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
  });
}

// Export the Express app for serverless platforms (such as Vercel)
module.exports = app;
