const express = require('express');
const cors = require('cors');
const pool = require('./config/db');
const asyncHandler = require('./shared/utils/asyncHandler');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/health', asyncHandler(async (req, res) => {
  try {
    await pool.query('SELECT 1');
    res.status(200).json({
      success: true,
      message: 'OK',
      data: { db: 'ok' },
    });
  } catch (error) {
    console.error('Database health check failed:', error);
    res.status(500).json({
      success: false,
      error: {
        code: 'DB_DOWN',
        message: 'Database unreachable',
      },
    });
  }
}));

module.exports = app;
