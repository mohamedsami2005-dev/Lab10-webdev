const express = require('express');
const courseRouter = require('./routes/courseRouter');

const app = express();
app.use(express.json());

// Health check endpoint for CI tests and Railway
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.use('/api/courses', courseRouter);

app.use((req, res) => {
  res.status(404).send('Page not found');
});

module.exports = app;
