const mongoose = require("mongoose");
const Product = require("../models/Product");
const Order = require("../models/Order");

async function createOrder(req, res) {
    try {
        const requestedItems = req.body.items;
        const shippingAddress = req.body.shippingAddress || {};
        if (!Array.isArray(requestedItems) || requestedItems.length === 0) {
            return res.status(400).json({ message: "Your cart is empty." });
        }
        const requiredFields = ["name", "email", "phone", "address"];
        const addressIsComplete = requiredFields.every(function (field) {
            return String(shippingAddress[field] || "").trim().length > 0;
        });
        if (!addressIsComplete) return res.status(400).json({ message: "Please complete all delivery details." });
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(shippingAddress.email).trim())) {
            return res.status(400).json({ message: "Please enter a valid delivery email address." });
        }
        if (!/^(\+92|0)?3[0-9]{9}$/.test(String(shippingAddress.phone).trim())) {
            return res.status(400).json({ message: "Please enter a valid Pakistani mobile number." });
        }
        for (const item of requestedItems) {
            const quantity = Number(item && item.quantity);
            if (!item || !mongoose.Types.ObjectId.isValid(item.productId) || !Number.isInteger(quantity) || quantity < 1 || quantity > 20) {
                return res.status(400).json({ message: "One or more cart items are invalid." });
            }
        }
        const productIds = requestedItems.map(function (item) { return item.productId; });
        const databaseProducts = await Product.find({ _id: { $in: productIds } });
        const productMap = new Map(databaseProducts.map(function (product) {
            return [product._id.toString(), product];
        }));
        const savedItems = [];
        let totalAmount = 0;
        for (const requestedItem of requestedItems) {
            const product = productMap.get(requestedItem.productId);
            if (!product) return res.status(404).json({ message: "A product in your cart could not be found." });
            const quantity = Number(requestedItem.quantity);
            const lineTotal = product.price * quantity;
            savedItems.push({
                product: product._id,
                productName: product.name,
                priceAtPurchase: product.price,
                quantity: quantity,
                lineTotal: lineTotal
            });
            totalAmount += lineTotal;
        }
        const newOrder = await Order.create({
            user: req.user.id,
            items: savedItems,
            shippingAddress: {
                name: String(shippingAddress.name).trim(),
                email: String(shippingAddress.email).trim().toLowerCase(),
                phone: String(shippingAddress.phone).trim(),
                address: String(shippingAddress.address).trim()
            },
            totalAmount: totalAmount
        });
        return res.status(201).json({
            message: "Your order has been placed successfully.",
            order: {
                id: newOrder._id,
                totalAmount: newOrder.totalAmount,
                itemCount: newOrder.items.length,
                status: newOrder.status,
                createdAt: newOrder.createdAt
            }
        });
    } catch (error) {
        return res.status(500).json({ message: "Could not place your order." });
    }
}

module.exports = { createOrder };
