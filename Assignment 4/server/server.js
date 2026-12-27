// Load environment variables before importing application configuration.
require('dotenv').config();
const express = require('express');
const path = require('path');
const connectDB = require('./config/db');
const seedProducts = require('./seed/seedProducts');
const pageRoutes = require('./routes/pageRoutes');
const productRoutes = require('./routes/productRoutes');
const authRoutes = require('./routes/authRoutes');
const orderRoutes = require('./routes/orderRoutes');
const requestLogger = require('./middleware/requestLogger');
const app = express();
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));
app.use(requestLogger);
app.use('/', pageRoutes);
app.use('/api/products', productRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/orders', orderRoutes);
app.use((req, res) => res.status(404).json({ message: 'Route not found.' }));
app.use((error, req, res, next) => {
  console.error(error);
  res.status(500).json({ message: 'An unexpected server error occurred.' });
});
const PORT = process.env.PORT || 3000;
connectDB()
  .then(seedProducts)
  .then(() => app.listen(PORT, () => console.log(`Savy Thrift running at http://localhost:${PORT}`)))
  .catch(error => { console.error('Application startup failed:', error.message); process.exit(1); });
