require('dotenv').config();
const express = require('express');
const cors = require('cors');
const librariesRouter = require('./src/routes/libraries');
const db = require('./src/db');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/libraries', librariesRouter);

// Simple DB connection check
db.pool.connect()
  .then(() => console.log('✅ Connected to PostgreSQL'))
  .catch(err => console.error('❌ DB connection error:', err));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));