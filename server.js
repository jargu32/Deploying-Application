// Practice 12: Enhancing Deployment with Environment Variables (built on Practice 9–11)

// Import the Express framework
const express = require('express');

// Initialize the Express application
const app = express();

// Use the cloud platform's assigned PORT, falling back to 3000 locally
const PORT = process.env.PORT || 3000;

// Read environment-specific greeting with a fallback default
const greeting = process.env.GREETING || 'Hello from your deployed app!';

// Middleware to parse incoming JSON request bodies
app.use(express.json());

/**
 * GET /
 * Simple landing page to verify the deployed application in the browser.
 */
app.get('/', (req, res) => {
  res.send(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <title>Express App</title>
  <style>
    body { font-family: Arial, sans-serif; margin: 40px; max-width: 500px; }
    input { display: block; margin: 6px 0; padding: 6px; width: 100%; box-sizing: border-box; }
    button { padding: 6px 12px; margin-top: 4px; }
    pre { background: #f4f4f4; padding: 10px; }
  </style>
</head>
<body>
  <h1>My Express App</h1>
  <p>Server is running.</p>

  <h3>Endpoints</h3>
  <ul>
    <li>GET <a href="/api/message">/api/message</a></li>
    <li>POST /api/notes</li>
  </ul>

  <h3>Test /api/notes</h3>
  <form id="noteForm">
    <input id="name" placeholder="Name" required />
    <input id="note" placeholder="Note" required />
    <button type="submit">Send</button>
  </form>
  <pre id="output"></pre>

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
 * Returns a JSON response using the GREETING environment variable.
 */
app.get('/api/message', (req, res) => {
  res.json({ message: greeting });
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
