require("dotenv").config();

const mongoose = require("mongoose");
const connectDB = require("./config/db");
const Product = require("./models/Product");

const products = [
    {
        name: "Classic Graphic T-Shirt",
        price: 950,
        category: "Tops",
        image: "",
        description: "A comfortable pre-loved graphic t-shirt for everyday outfits.",
        stock: 12
    },
    {
        name: "Vintage Denim Jeans",
        price: 1850,
        category: "Bottoms",
        image: "",
        description: "Classic denim jeans with a timeless vintage look.",
        stock: 8
    },
    {
        name: "Oversized Hoodie",
        price: 2400,
        category: "Outerwear",
        image: "",
        description: "A relaxed-fit hoodie that works well for casual styling.",
        stock: 7
    },
    {
        name: "Checked Flannel Shirt",
        price: 1450,
        category: "Tops",
        image: "",
        description: "A versatile checked shirt that can be worn on its own or layered.",
        stock: 10
    },
    {
        name: "Everyday Knit Sweater",
        price: 2100,
        category: "Outerwear",
        image: "",
        description: "A soft knit sweater suitable for comfortable everyday wear.",
        stock: 6
    },
    {
        name: "Relaxed Fit Cargo Pants",
        price: 1950,
        category: "Bottoms",
        image: "",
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
        image: "",
        description: "A lightweight outer layer with a sporty streetwear style.",
        stock: 5
    },
    {
        name: "Classic Cotton Cap",
        price: 750,
        category: "Accessories",
        image: "",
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
