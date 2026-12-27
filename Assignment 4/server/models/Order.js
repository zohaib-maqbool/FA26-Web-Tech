const mongoose = require('mongoose');
// Each order belongs to the user whose JWT was verified by middleware.
const orderSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  items: [{ product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true }, name: String, price: Number, quantity: { type: Number, min: 1, required: true } }],
  totalAmount: { type: Number, required: true, min: 0 },
  shippingAddress: { name: String, email: String, phone: String, address: String }
}, { timestamps: true });
module.exports = mongoose.model('Order', orderSchema);
