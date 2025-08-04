import mongoose from 'mongoose';

const paymentSchema = new mongoose.Schema({
  orderId: mongoose.Types.ObjectId,
  user_id: Number, // <-- corregido
  totalAmount: Number,
  paymentMethod: String,
  transactionId: String,
}, { timestamps: true });

const Payment = mongoose.model('Payment', paymentSchema);

export default Payment;
