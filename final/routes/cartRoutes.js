const express = require("express");
const mongoose = require("mongoose");
const router = express.Router();

const Product = require("../models/Product");

const MAX_QUANTITY = 4;
const FREE_SHIPPING_THRESHOLD = 2100;
const SHIPPING_CHARGE = 200;

// Display the cart page.
router.get("/", async (req, res, next) => {
    try {
        const cart = req.session.cart || [];

        if (cart.length === 0) {
            return res.render("cart", {
                cartItems: [],
                subtotal: 0,
                shipping: 0,
                grandTotal: 0,
                amountForFreeShipping: FREE_SHIPPING_THRESHOLD,
                isFreeShipping: false
            });
        }

        // Fetch all cart products in one database query.
        const productIds = cart
            .filter(item => mongoose.isValidObjectId(item.productId))
            .map(item => item.productId);

        const products = await Product.find({
            _id: { $in: productIds }
        });

        const cartItems = cart
            .map(item => {
                const product = products.find(
                    currentProduct => currentProduct._id.toString() === item.productId.toString()
                );

                if (!product) {
                    return null;
                }

                const quantity = Number(item.qty) || 0;

                return {
                    product,
                    quantity,
                    lineTotal: product.price * quantity
                };
            })
            .filter(item => item !== null);

        const subtotal = cartItems.reduce(
            (total, item) => total + item.lineTotal,
            0
        );

        const isFreeShipping = subtotal >= FREE_SHIPPING_THRESHOLD;
        const shipping = cartItems.length === 0
            ? 0
            : (isFreeShipping ? 0 : SHIPPING_CHARGE);

        const grandTotal = subtotal + shipping;
        const amountForFreeShipping = Math.max(
            0,
            FREE_SHIPPING_THRESHOLD - subtotal
        );

        res.render("cart", {
            cartItems,
            subtotal,
            shipping,
            grandTotal,
            amountForFreeShipping,
            isFreeShipping
        });
    } catch (error) {
        next(error);
    }
});

// Add a product to the session cart.
router.post("/add/:id", async (req, res, next) => {
    try {
        const productId = req.params.id;

        if (!mongoose.isValidObjectId(productId)) {
            req.flash("error", "Invalid product.");
            return res.redirect("/");
        }

        const product = await Product.findById(productId);

        if (!product) {
            req.flash("error", "Product not found.");
            return res.redirect("/");
        }

        if (product.stock < 1) {
            req.flash("error", `${product.name} is out of stock.`);
            return res.redirect("back");
        }

        const requestedQty = Number.parseInt(req.body.qty || "1", 10);

        if (!Number.isInteger(requestedQty) || requestedQty < 1) {
            req.flash("error", "Please enter a valid quantity.");
            return res.redirect("back");
        }

        const cart = req.session.cart || [];
        const existingItem = cart.find(
            item => item.productId.toString() === productId
        );

        const currentQty = existingItem ? Number(existingItem.qty) : 0;
        const allowedLimit = Math.min(MAX_QUANTITY, product.stock);

        if (currentQty + requestedQty > allowedLimit) {
            req.flash(
                "error",
                `You can add only up to ${allowedLimit} of ${product.name} (limited by quantity or available stock).`
            );
            return res.redirect("back");
        }

        if (existingItem) {
            existingItem.qty = currentQty + requestedQty;
        } else {
            cart.push({ productId, qty: requestedQty });
        }

        req.session.cart = cart;
        req.flash("success", `${product.name} added to cart.`);
        res.redirect("back");
    } catch (error) {
        next(error);
    }
});

module.exports = router;
