const router = require('express').Router();
const pages = require('../controllers/pageController');
router.get('/', pages.home);
router.get('/product/:id', pages.product);
router.get('/cart', pages.cart);
router.get('/login', pages.login);
router.get('/register', pages.register);
module.exports = router;
