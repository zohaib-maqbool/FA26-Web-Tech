const Product = require('../models/Product');

// Preserve existing products; insert the Assignment 3 catalogue only when empty.
module.exports = async function seedProducts() {
  const count = await Product.countDocuments();
  if (count > 0) {
    console.log(`Product collection already contains ${count} products.`);
    return;
  }
  const products = [
    { name: 'Vintage Washed Hoodie', price: 2450, image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=650&q=85', description: 'Pre-loved hoodie in great condition.' },
    { name: 'Retro Graphic Tee', price: 1350, image: 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=650&q=85', description: 'A relaxed vintage graphic T-shirt.' },
    { name: 'Classic Denim Jacket', price: 3200, image: 'https://images.unsplash.com/photo-1544022613-e87ca75a784a?auto=format&fit=crop&w=650&q=85', description: 'A classic denim layer.' },
    { name: 'Relaxed Cargo Pants', price: 2150, image: 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?auto=format&fit=crop&w=650&q=85', description: 'Comfortable relaxed-fit cargo pants.' },
    { name: 'Oversized Black Tee', price: 1250, image: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=650&q=85', description: 'An everyday oversized black tee.' },
    { name: 'Vintage Flannel Shirt', price: 1750, image: 'https://images.unsplash.com/photo-1598032895397-b9472444bf93?auto=format&fit=crop&w=650&q=85', description: 'A timeless pre-loved flannel shirt.' },
    { name: 'Everyday Knit Sweater', price: 2100, image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=650&q=85', description: 'A soft sweater for everyday styling.' },
    { name: 'Streetwear Windbreaker', price: 2950, image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?auto=format&fit=crop&w=650&q=85', description: 'A lightweight streetwear layer.' }
  ];
  await Product.insertMany(products);
  console.log('Eight starter products inserted into MongoDB.');
};
