const express = require("express");
const mongoose = require("mongoose");
const router = express.Router();

const Product = require("../models/Product");

const MAX_QUANTITY = 4;
const FREE_SHIPPING_THRESHOLD = 2100;
const SHIPPING_CHARGE = 200;

// Show the cart and load all cart products with one database query.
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

        const validCart = cart.filter(item =>
            mongoose.isValidObjectId(item.productId)
        );

        const productIds = validCart.map(item => item.productId);

        const products = await Product.find({
            _id: { $in: productIds }
        });

        const foundProductIds = products.map(product => product._id.toString());

        // Remove invalid or deleted products from the session cart.
        const cleanedCart = validCart.filter(item =>
            foundProductIds.includes(item.productId.toString())
        );

        const removedCount = cart.length - cleanedCart.length;

        if (removedCount > 0) {
            req.session.cart = cleanedCart;
            // flashLocals has already run, so add to this response directly.
            res.locals.flash.error.push(
                "One or more products were no longer available and have been removed from your cart."
            );
            res.locals.cartCount = cleanedCart.reduce((total, item) => total + item.qty, 0);
        }

        const cartItems = cleanedCart.map(item => {
            const product = products.find(
                currentProduct =>
                    currentProduct._id.toString() === item.productId.toString()
            );

            const quantity = Number(item.qty) || 0;

            return {
                product,
                quantity,
                lineTotal: product.price * quantity
            };
        });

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

// Update the quantity of one cart item.
router.post("/update/:id", async (req, res, next) => {
    try {
        const productId = req.params.id;

        if (!mongoose.isValidObjectId(productId)) {
            req.flash("error", "Invalid product.");
            return res.redirect("/cart");
        }

        const cart = req.session.cart || [];
        const item = cart.find(
            cartItem => cartItem.productId.toString() === productId
        );

        if (!item) {
            req.flash("error", "This item is not in your cart.");
            return res.redirect("/cart");
        }

        const quantity = Number.parseInt(req.body.qty, 10);

        if (!Number.isInteger(quantity)) {
            req.flash("error", "Please enter a valid quantity.");
            return res.redirect("/cart");
        }

        // A quantity of zero or less removes the item.
        if (quantity <= 0) {
            req.session.cart = cart.filter(
                cartItem => cartItem.productId.toString() !== productId
            );
            req.flash("success", "Item removed from your cart.");
            return res.redirect("/cart");
        }

        const product = await Product.findById(productId);

        if (!product) {
            req.session.cart = cart.filter(
                cartItem => cartItem.productId.toString() !== productId
            );
            req.flash("error", "This product is no longer available and was removed.");
            return res.redirect("/cart");
        }

        const allowedLimit = Math.min(MAX_QUANTITY, product.stock);

        if (quantity > allowedLimit) {
            req.flash(
                "error",
                `Quantity cannot exceed ${allowedLimit} for ${product.name}.`
            );
            return res.redirect("/cart");
        }

        if (product.stock < 1) {
            req.flash("error", `${product.name} is out of stock.`);
            return res.redirect("/cart");
        }

        item.qty = quantity;
        req.session.cart = cart;

        req.flash("success", "Cart quantity updated.");
        res.redirect("/cart");
    } catch (error) {
        next(error);
    }
});

// Remove one item from the cart.
router.post("/remove/:id", (req, res) => {
    const productId = req.params.id;

    req.session.cart = (req.session.cart || []).filter(
        item => item.productId.toString() !== productId
    );

    req.flash("success", "Item removed from your cart.");
    res.redirect("/cart");
});

// Remove every item from the cart.
router.post("/clear", (req, res) => {
    req.session.cart = [];
    req.flash("success", "Your cart has been cleared.");
    res.redirect("/cart");
});

module.exports = router;
