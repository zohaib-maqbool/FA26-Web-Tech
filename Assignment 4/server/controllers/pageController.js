const Product = require('../models/Product');
// Render EJS pages through the MVC view layer.
exports.home = async (req, res, next) => { try { const products = await Product.find().sort({ createdAt: -1 }); res.render('index', { products }); } catch (error) { next(error); } };
exports.product = async (req, res, next) => { try { const product = await Product.findById(req.params.id); if (!product) return res.status(404).render('product', { product: null }); res.render('product', { product }); } catch (error) { next(error); } };
exports.cart = (req, res) => res.render('cart');
exports.login = (req, res) => res.render('login');
exports.register = (req, res) => res.render('register');
