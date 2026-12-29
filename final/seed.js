require("dotenv").config();

const mongoose = require("mongoose");
const connectDB = require("./config/db");
const Product = require("./models/Product");

const products = [
    {
        name: "Classic Graphic T-Shirt",
        price: 950,
        category: "Tops",
        image: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=650&q=85",
        description: "A comfortable pre-loved graphic t-shirt for everyday outfits.",
        stock: 12
    },
    {
        name: "Vintage Denim Jeans",
        price: 1850,
        category: "Bottoms",
        image: "https://images.unsplash.com/photo-1544022613-e87ca75a784a?auto=format&fit=crop&w=650&q=85",
        description: "Classic denim jeans with a timeless vintage look.",
        stock: 8
    },
    {
        name: "Oversized Hoodie",
        price: 2400,
        category: "Outerwear",
        image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=650&q=85",
        description: "A relaxed-fit hoodie that works well for casual styling.",
        stock: 7
    },
    {
        name: "Checked Flannel Shirt",
        price: 1450,
        category: "Tops",
        image: "https://images.unsplash.com/photo-1598032895397-b9472444bf93?auto=format&fit=crop&w=650&q=85",
        description: "A versatile checked shirt that can be worn on its own or layered.",
        stock: 10
    },
    {
        name: "Everyday Knit Sweater",
        price: 2100,
        category: "Outerwear",
        image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=650&q=85",
        description: "A soft knit sweater suitable for comfortable everyday wear.",
        stock: 6
    },
    {
        name: "Relaxed Fit Cargo Pants",
        price: 1950,
        category: "Bottoms",
        image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=650&q=85",
        description: "Practical cargo pants with a relaxed fit and casual style.",
        stock: 9
    },
    {
        name: "Canvas Crossbody Bag",
        price: 1200,
        category: "Accessories",
        image: "",
        description: "A lightweight crossbody bag for carrying daily essentials.",
        stock: 11
    },
    {
        name: "Streetwear Windbreaker",
        price: 2950,
        category: "Outerwear",
        image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=650&q=85",
        description: "A lightweight outer layer with a sporty streetwear style.",
        stock: 5
    },
    {
        name: "Classic Cotton Cap",
        price: 750,
        category: "Accessories",
        image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=650&q=85",
        description: "A simple cotton cap that completes a casual outfit.",
        stock: 14
    }
];

async function seedDatabase() {
    try {
        await connectDB();

        await Product.deleteMany({});
        await Product.insertMany(products);

        console.log("Seed completed: exactly 9 products inserted.");
    } catch (error) {
        console.error("Seeding failed:", error.message);
        process.exitCode = 1;
    } finally {
        await mongoose.disconnect();
    }
}

seedDatabase();
