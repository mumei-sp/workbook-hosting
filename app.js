const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;
const GREETING = process.env.GREETING || 'Hello from the workbook';

let hits = 0;

app.get('/', (req, res) => {
  hits++;
  res.send(`${GREETING}! You are visitor #${hits}. (pid ${process.pid})`);
});

app.get('/health', (req, res) => res.json({ status: 'ok', pid: process.pid }));

// Deliberately crash the process so you can watch process managers react.
app.get('/boom', (req, res) => {
  res.send('Crashing in 1 second...');
  setTimeout(() => { throw new Error('Boom! Manual crash.'); }, 1000);
});

app.listen(PORT, () =>
  console.log(`Listening on http://0.0.0.0:${PORT} (pid ${process.pid})`)
);
