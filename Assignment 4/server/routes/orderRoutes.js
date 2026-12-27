const router = require('express').Router();
const orders = require('../controllers/orderController');
const requireAuth = require('../middleware/authMiddleware');
router.post('/', requireAuth, orders.create);
module.exports = router;
