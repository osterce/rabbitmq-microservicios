import mongoose from 'mongoose';

const reservationSchema = new mongoose.Schema({
  orderId: { type: mongoose.Types.ObjectId, required: true },
  items: [
    {
      productId: { type: mongoose.Types.ObjectId, required: true },
      name: String,
      quantity: Number,
      price: Number
    }
  ],
  status: { type: String, enum: ['PENDING', 'CONFIRMED', 'EXPIRED', 'CANCELLED'], default: 'PENDING' },
  user_id: Number,
  expireAt: { type: Date, required: true }
}, { timestamps: true });



export const Reservation = mongoose.model('Reservation', reservationSchema);
