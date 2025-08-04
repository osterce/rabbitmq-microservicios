import { Reservation } from '../models/reservationModel.js';
import Product from '../models/productModel.js'

export default class InventoryService {
  constructor(ReservationModel, ProductModel) {
    this.Reservation = ReservationModel;
    this.Product = ProductModel;
  }
  // Reservar stock temporalmente
  async reserveItems(orderData) {
    // 1. Reducir stock disponible temporalmente
    for (const item of orderData.items) {
      const product = await Product.findById(item.productId);
      if (!product || product.quantity < item.quantity) {
        throw new Error(`Stock insuficiente para el producto ${item.name}`);
      }
      product.quantity -= item.quantity;
      await product.save();
    }

    // 2. Crear reserva
    const reservation = await Reservation.create({
      orderId: orderData.orderId,
      items: orderData.items,
      user_id: orderData.user_id,
      status: 'PENDING',
      expireAt: orderData.expireAt
    });

    return reservation;
  }

  // Confirmar pago y descontar permanentemente
  async confirmReservation(orderId) {
    const reservation = await Reservation.findOne({ orderId });

    if (!reservation) throw new Error('Reserva no encontrada');

    reservation.status = 'CONFIRMED';
    await reservation.save();

    // Los productos ya están descontados, no hacemos nada más
    return reservation;
  }

  // Cancelar o expirar la reserva y devolver stock
  async cancelReservation(orderId) {
    console.log(`Attempting to cancel reservation ${orderId}`);
    const reservation = await Reservation.findOne({ orderId });

    if (!reservation) {
      console.log(`Reservation ${orderId} not found for cancellation.`);
      throw new Error('Reserva no encontrada');
    }

    console.log(`Found reservation ${orderId} to cancel. Restocking items.`);
    // Devolver stock
    for (const item of reservation.items) {
      await Product.findByIdAndUpdate(item.productId, { $inc: { quantity: item.quantity } });
      console.log(`Returned ${item.quantity} of product ${item.productId} to stock.`);
    }

    reservation.status = 'CANCELLED';
    await reservation.save();
    console.log(`Reservation ${orderId} status set to CANCELLED.`);

    return reservation;
  }

  // Revisa y cancela reservas expiradas
  async checkExpiredReservations() {
    console.log('Checking for expired reservations...');
    const expired = await Reservation.find({
      expireAt: { $lte: new Date() },
      status: 'PENDING'
    });

    if (expired.length > 0) {
      console.log(`Found ${expired.length} expired reservations.`);
    }

    for (const reservation of expired) {
      await this.cancelReservation(reservation.orderId);
      console.log(`Reserva ${reservation.orderId} expirada y cancelada.`);
    }
  }
}
