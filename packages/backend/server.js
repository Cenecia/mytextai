require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { sequelize } = require('./src/config/database');

const app = express();
const PORT = process.env.PORT || 8080;

app.use(cors());
app.use(express.json());

// Health check endpoint for Cloud Run
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok' });
});

app.get('/api/status', async (req, res) => {
  try {
    await sequelize.authenticate();
    res.json({ database: 'connected', server: 'running' });
  } catch (error) {
    res.status(500).json({ database: 'error', error: error.message });
  }
});

app.listen(PORT, async () => {
  console.log(`Server listening on port ${PORT}`);
  try {
    // Note: in a real production scenario, avoid sync() in favor of migrations
    await sequelize.authenticate();
    console.log('Database connection has been established successfully.');
  } catch (error) {
    console.error('Unable to connect to the database:', error);
  }
});
