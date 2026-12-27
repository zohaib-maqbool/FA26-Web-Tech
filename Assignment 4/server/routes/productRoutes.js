const router = require('express').Router();
const products = require('../controllers/productController');
router.get('/', products.list);
router.get('/:id', products.getOne);
module.exports = router;
