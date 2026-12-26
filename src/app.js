const express = require('express');
const { calculateRemainingStock } = require('./stock');
const register = require('./metrics');

const app = express();
app.use(express.json());

app.get('/health', (req, res) => {
  res.status(200).json({ status: 'UP', message: 'Inventory API is running' });
});

app.get('/metrics', async (req, res) => {
  res.set('Content-Type', register.contentType);
  res.end(await register.metrics());
});

app.post('/stock', (req, res) => {
  const { quantity, sold } = req.body || {};
  try {
    const remaining = calculateRemainingStock(quantity, sold);
    res.status(200).json({ quantity, sold, remaining });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Malformed JSON bodies are treated as invalid input
app.use((err, req, res, next) => {
  if (err.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'Request body must be valid JSON' });
  }
  return next(err);
});

module.exports = app;
