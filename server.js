const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./config/db');

dotenv.config();
const app = express();
connectDB();

// ✅ Correct and strict CORS setup
app.use(cors({
  origin: [
    'http://localhost:8080',
    'http://127.0.0.1:8080',
    'http://192.168.56.1:8080',
    'http://172.20.10.4:8080'
  ],
  credentials: true,
}));

app.use(express.json());

// ✅ Import routes *before* starting server
app.use('/api/auth', require('./routes/auth'));
app.use('/api/complaints', require('./routes/complaints'));
app.use('/api/users', require('./routes/userRoutes')); // 👈 move this up

// ✅ Test route to confirm CORS
app.get('/test-cors', (req, res) => {
  res.json({ message: 'CORS working properly' });
});

// ✅ Start server last
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
