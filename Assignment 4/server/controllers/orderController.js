const Product = require('../models/Product');
const Order = require('../models/Order');
// Create an order using database prices and the authenticated user's ID.
exports.create = async (req, res) => {
  const { items, shippingAddress } = req.body;
  if (!Array.isArray(items) || items.length === 0) return res.status(400).json({ message: 'Your cart is empty.' });
  if (!shippingAddress || !shippingAddress.name || !shippingAddress.email || !shippingAddress.address) return res.status(400).json({ message: 'Complete the delivery details.' });
  const savedItems = []; let totalAmount = 0;
  for (const item of items) {
    const quantity = Number(item.quantity);
    if (!Number.isInteger(quantity) || quantity < 1 || quantity > 20) return res.status(400).json({ message: 'Invalid product quantity.' });
    const product = await Product.findById(item.productId);
    if (!product) return res.status(404).json({ message: 'A product in your cart no longer exists.' });
    savedItems.push({ product: product._id, name: product.name, price: product.price, quantity });
    totalAmount += product.price * quantity;
  }
  const order = await Order.create({ user: req.user.id, items: savedItems, totalAmount, shippingAddress });
  res.status(201).json({ message: 'Order created successfully.', order: { id: order._id, totalAmount } });
};
