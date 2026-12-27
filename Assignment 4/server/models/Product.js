const mongoose = require('mongoose');
// Define the fields stored for each product in MongoDB.
const productSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  description: { type: String, required: true },
  price: { type: Number, required: true, min: 0 },
  image: { type: String, default: '' },
  category: { type: String, default: 'Thrift' },
  stock: { type: Number, default: 20, min: 0 }
}, { timestamps: true });
module.exports = mongoose.model('Product', productSchema);
