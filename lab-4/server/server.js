const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

const products = [
    {
        id: 1,
        name: "Vintage Washed Hoodie",
        price: 2450,
        image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=650&q=85",
        description: "Pre-loved hoodie in great condition."
    },
    {
        id: 2,
        name: "Retro Graphic Tee",
        price: 1350,
        image: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=650&q=85",
        description: "A relaxed vintage graphic T-shirt."
    },
    {
        id: 3,
        name: "Classic Denim Jacket",
        price: 3200,
        image: "https://images.unsplash.com/photo-1544022613-e87ca75a784a?auto=format&fit=crop&w=650&q=85",
        description: "A classic denim layer."
    },
    {
        id: 4,
        name: "Relaxed Cargo Pants",
        price: 2150,
        image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=650&q=85",
        description: "Comfortable relaxed-fit cargo pants."
    },
    {
        id: 5,
        name: "Oversized Black Tee",
        price: 1250,
        image: "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=650&q=85",
        description: "An everyday oversized black tee."
    },
    {
        id: 6,
        name: "Vintage Flannel Shirt",
        price: 1750,
        image: "https://images.unsplash.com/photo-1598032895397-b9472444bf93?auto=format&fit=crop&w=650&q=85",
        description: "A timeless pre-loved flannel shirt."
    },
    {
        id: 7,
        name: "Everyday Knit Sweater",
        price: 2100,
        image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=650&q=85",
        description: "A soft sweater for everyday styling."
    },
    {
        id: 8,
        name: "Streetwear Windbreaker",
        price: 2950,
        image: "https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=650&q=85",
        description: "A lightweight streetwear layer."
    }
];

app.use(express.static(path.join(__dirname, "public")));

app.get("/api/products", function (req, res) {
    res.status(200).json(products);
});

app.listen(PORT, function () {
    console.log("Savy Thrift server is running at http://localhost:" + PORT);
});
