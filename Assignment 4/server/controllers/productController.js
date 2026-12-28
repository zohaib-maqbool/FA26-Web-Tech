const mongoose = require("mongoose");
const Product = require("../models/Product");

async function getAllProducts(req, res) {
    try {
        const products = await Product.find().sort({ legacyId: 1 });
        return res.status(200).json(products);
    } catch (error) {
        return res.status(500).json({ message: "Could not load products." });
    }
}

async function getProductById(req, res) {
    try {
        const requestedId = req.params.id;
        let product = null;
        if (mongoose.Types.ObjectId.isValid(requestedId)) {
            product = await Product.findById(requestedId);
        } else if (/^\d+$/.test(requestedId)) {
            product = await Product.findOne({ legacyId: Number(requestedId) });
        } else {
            return res.status(400).json({ message: "Product ID format is invalid." });
        }
        if (!product) return res.status(404).json({ message: "Product not found." });
        return res.status(200).json(product);
    } catch (error) {
        return res.status(500).json({ message: "Could not load this product." });
    }
}

module.exports = { getAllProducts, getProductById };
