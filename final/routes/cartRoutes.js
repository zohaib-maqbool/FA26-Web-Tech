const express = require("express");
const mongoose = require("mongoose");
const Product = require("../models/Product");

const router = express.Router();

const MAX_QUANTITY = 4;

router.post("/add/:id", async function (req, res, next) {
    try {
        const returnTo = req.get("Referer") || "/";
        const productId = req.params.id;

        if (!mongoose.isValidObjectId(productId)) {
            req.flash("error", "This product could not be found.");
            return res.redirect(returnTo);
        }

        const product = await Product.findById(productId);

        if (!product) {
            req.flash("error", "This product could not be found.");
            return res.redirect(returnTo);
        }

        if (product.stock < 1) {
            req.flash("error", `${product.name} is out of stock.`);
            return res.redirect(returnTo);
        }

        const requestedQty = req.body.qty === undefined ? 1 : Number(req.body.qty);

        if (!Number.isInteger(requestedQty) || requestedQty < 1) {
            req.flash("error", "Please enter a valid quantity.");
            return res.redirect(returnTo);
        }

        if (!req.session.cart) {
            req.session.cart = [];
        }

        const existingItem = req.session.cart.find(function (item) {
            return item.productId === product._id.toString();
        });

        const currentQty = existingItem ? existingItem.qty : 0;
        const newQty = currentQty + requestedQty;
        const allowedLimit = Math.min(MAX_QUANTITY, product.stock);

        if (newQty > allowedLimit) {
            req.flash("error", `The limit for ${product.name} is ${allowedLimit}. Nothing was added.`);
            return res.redirect(returnTo);
        }

        if (existingItem) {
            existingItem.qty = newQty;
        } else {
            req.session.cart.push({
                productId: product._id.toString(),
                qty: requestedQty
            });
        }

        req.flash("success", `${product.name} added to cart`);
        return res.redirect(returnTo);
    } catch (error) {
        next(error);
    }
});

module.exports = router;
