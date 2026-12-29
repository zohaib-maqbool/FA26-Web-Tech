const express = require("express");
const router = express.Router();

// Temporary sample data for Task 1.
// Task 3 will replace this array with Product.find() from MongoDB.
const products = [
    { id: "1", name: "Vintage Washed Hoodie", price: 2450, category: "Hoodies", image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=650&q=85", description: "A comfortable vintage-inspired hoodie with a relaxed streetwear look.", stock: 1 },
    { id: "2", name: "Retro Graphic Tee", price: 1350, category: "T-Shirts", image: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=650&q=85", description: "A classic graphic tee for everyday outfits.", stock: 4 },
    { id: "3", name: "Classic Denim Jacket", price: 3200, category: "Jackets", image: "https://images.unsplash.com/photo-1544022613-e87ca75a784a?auto=format&fit=crop&w=650&q=85", description: "A timeless denim jacket, selected for its character and quality.", stock: 2 },
    { id: "4", name: "Relaxed Cargo Pants", price: 2150, category: "Bottoms", image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=650&q=85", description: "Relaxed-fit cargo pants with a practical streetwear style.", stock: 3 },
    { id: "5", name: "Oversized Black Tee", price: 1250, category: "T-Shirts", image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=650&q=85", description: "An easy-to-style oversized black tee.", stock: 5 },
    { id: "6", name: "Vintage Flannel Shirt", price: 1750, category: "Shirts", image: "https://images.unsplash.com/photo-1598032895397-b9472444bf93?auto=format&fit=crop&w=650&q=85", description: "A versatile flannel shirt for layering.", stock: 2 },
    { id: "7", name: "Everyday Knit Sweater", price: 2100, category: "Sweaters", image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=650&q=85", description: "A comfortable knit sweater for daily wear.", stock: 3 },
    { id: "8", name: "Streetwear Windbreaker", price: 2950, category: "Jackets", image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=650&q=85", description: "A lightweight windbreaker with a sporty look.", stock: 1 }
];

router.get("/", (req, res) => {
    res.render("index", { products });
});

router.get("/products/:id", (req, res) => {
    const product = products.find(item => item.id === req.params.id);

    if (!product) {
        return res.status(404).send("Product not found");
    }

    res.render("product", { product });
});

module.exports = router;
