const Product = require('../models/Product');
// Return product documents as JSON for frontend fetch requests.
exports.list = async (req, res) => { const products = await Product.find().sort({ createdAt: -1 }); res.status(200).json(products); };
exports.getOne = async (req, res) => { const product = await Product.findById(req.params.id); if (!product) return res.status(404).json({ message: 'Product not found.' }); res.status(200).json(product); };
