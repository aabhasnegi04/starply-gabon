require('dotenv').config();
const express = require('express');
const cors = require('cors');
const { sql, poolPromise } = require('./config/db');
const authRoutes = require('./routes/auth');
const docsRoutes = require('./routes/docs');

const app = express();
// CORS configuration with dynamic allowlist
const allowlist = process.env.NODE_ENV === 'production'
  ? ['https://client.stpudhim.in']
  : ['http://localhost:3000', 'http://localhost:5173'];

const corsOptionsDelegate = function (req, callback) {
  const requestOrigin = req.header('Origin');
  const isAllowed = requestOrigin && allowlist.includes(requestOrigin);
  const options = isAllowed
    ? { origin: true, credentials: true, methods: ['GET', 'POST', 'OPTIONS'], optionsSuccessStatus: 200 }
    : { origin: false };
  callback(null, options);
};

// Enable CORS for all routes and handle preflight explicitly
app.use(cors(corsOptionsDelegate));
app.use(express.json());

// Use auth routes
app.use('/api/auth', authRoutes);
// Use docs routes
app.use('/api/docs', docsRoutes);

// Root health endpoint for backend domain
app.get('/', (req, res) => {
  res.type('text/plain').send('Star Ply Gabon API is running');
});

// Test DB connection route
app.get('/api/test-db', async (req, res) => {
    try {
        const pool = await poolPromise;
        const result = await pool.request().query('SELECT 1 AS test');
        res.json({ success: true, result: result.recordset });
    } catch (err) {
        res.status(500).json({ success: false, error: err.message });
    }
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});