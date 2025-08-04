import mongoose from 'mongoose';

const itemSchema = new mongoose.Schema({
  productId: mongoose.Schema.Types.ObjectId,
  name: String,
  quantity: Number,
  price: Number
}, { _id: false });

const orderSchema = new mongoose.Schema({
  user_id: Number,
  items: [itemSchema],
  totalAmount: Number,
  status: {
    type: String,
    enum: ["PENDING", "PAID", "CANCELLED"],
    default: "PENDING"
  },
  paymentMethod: {
    type: String,
    enum: ["QR", "CARD"]
  }
}, { timestamps: { createdAt: 'createdAt' } });

const Order = mongoose.model('Order', orderSchema);
export default Order;