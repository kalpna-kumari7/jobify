require('dotenv').config();
const express = require('express');
const session = require('express-session');
const cookieParser = require('cookie-parser');
const cors = require('cors');
const sessionMiddleware = require('./middleware/sessionMiddleware');

// Routes
const authRoutes = require('./routes/authRoutes');
const accountRoutes = require('./routes/accountRoutes');
const dashboardRoutes = require('./routes/dashboardRoutes');
const jobsRoutes = require('./routes/jobRoutes');

const app = express();

// -------------------- MIDDLEWARE --------------------

// Parse JSON & URL-encoded
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Cookie parser
app.use(cookieParser());

// Serve static files
app.use('/uploads', express.static('public/uploads'));

// CORS
app.use(cors({
  origin:'http://127.0.0.1:5500' ,
  credentials: true
}));

// Session middleware
app.use(sessionMiddleware);

// -------------------- ROUTES --------------------
app.use('/auth', authRoutes);
app.use('/account', accountRoutes);
app.use('/dashboard', dashboardRoutes);
app.use('/jobs', jobsRoutes);

// Health check
app.get('/', (req, res) => {
  res.send('Server is running...');
});

// -------------------- ERROR HANDLING --------------------
app.use((req, res, next) => {
  res.status(404).json({ success: false, message: 'Route not found' });
});

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ success: false, message: 'Internal Server Error' });
});

// -------------------- START SERVER --------------------
const PORT = process.env.PORT || 5000;
app.listen(PORT, '127.0.0.1', () => {
  console.log('Server running on http://127.0.0.1:5000')
});