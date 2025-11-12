// server.js
const express = require('express');
const fetch = require('node-fetch'); // npm install node-fetch@2
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

app.use(cors()); // allow frontend requests

// Fetch .ics feed from Canvas
app.get('/fetch-ics', async (req, res) => {
  const feedUrl = req.query.url;
  if (!feedUrl) return res.status(400).send('Missing URL');

  try {
    const response = await fetch(feedUrl);
    const text = await response.text();
    res.set('Content-Type', 'text/plain');
    res.send(text);
  } catch (err) {
    console.error(err);
    res.status(500).send('Failed to fetch feed');
  }
});

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));