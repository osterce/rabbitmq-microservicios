import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({
  name: String,
  sku: String,
  description: String,
  category: String,
  price: Number,
  quantity: Number
}, { timestamps: true });

const Product = mongoose.model('Product', productSchema);

export default Product;