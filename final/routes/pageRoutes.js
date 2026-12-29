const express = require("express");
const mongoose = require("mongoose");
const Product = require("../models/Product");

const router = express.Router();

router.get("/", async function (req, res, next) {
    try {
        const products = await Product.find();
        res.render("index", { products });
    } catch (error) {
        next(error);
    }
});

router.get("/products/:id", async function (req, res, next) {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(404).render("not-found");
        }

        const product = await Product.findById(req.params.id);

        if (!product) {
            return res.status(404).render("not-found");
        }

        res.render("product", { product });
    } catch (error) {
        next(error);
    }
});

module.exports = router;
