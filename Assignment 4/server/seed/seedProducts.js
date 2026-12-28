const Product = require("../models/Product");

const startingProducts = [
    { legacyId: 1, name: "Vintage Washed Hoodie", price: 2450, image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=650&q=85", description: "Pre-loved hoodie in great condition." },
    { legacyId: 2, name: "Retro Graphic Tee", price: 1350, image: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=650&q=85", description: "A relaxed vintage graphic T-shirt." },
    { legacyId: 3, name: "Classic Denim Jacket", price: 3200, image: "https://images.unsplash.com/photo-1544022613-e87ca75a784a?auto=format&fit=crop&w=650&q=85", description: "A classic denim layer." },
    { legacyId: 4, name: "Relaxed Cargo Pants", price: 2150, image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=650&q=85", description: "Comfortable relaxed-fit cargo pants." },
    { legacyId: 5, name: "Oversized Black Tee", price: 1250, image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=650&q=85", description: "An everyday oversized black tee." },
    { legacyId: 6, name: "Vintage Flannel Shirt", price: 1750, image: "https://images.unsplash.com/photo-1598032895397-b9472444bf93?auto=format&fit=crop&w=650&q=85", description: "A timeless pre-loved flannel shirt." },
    { legacyId: 7, name: "Everyday Knit Sweater", price: 2100, image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=650&q=85", description: "A soft sweater for everyday styling." },
    { legacyId: 8, name: "Streetwear Windbreaker", price: 2950, image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=650&q=85", description: "A lightweight streetwear layer." }
];

async function seedProducts() {
    const productCount = await Product.countDocuments();

    if (productCount === 0) {
        await Product.insertMany(startingProducts);
        console.log("Eight starter products were added to MongoDB.");
    } else {
        console.log("Product collection already has data; starter products were not added again.");
    }
}

module.exports = seedProducts;
