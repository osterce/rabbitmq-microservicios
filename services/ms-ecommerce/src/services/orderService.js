import { publishMessage } from '../config/rabbitmq.js';

class OrderService {
  constructor(orderRepo) {
    this.orderRepo = orderRepo;
  }

  async createOrder(data) {
    // 1. Guardar orden en la base de datos
    const order = await this.orderRepo.create(data);

    // 2. Enviar evento a ms-inventory para reservar stock
    publishMessage('inventory.reserve', {
      orderId: order._id,
      items: order.items,
      status: order.status,
      user_id: order.user_id,
      expireAt: new Date(Date.now() + 60 * 1000) // 1 minute and 30 seconds
      //expireAt: new Date(Date.now() + 12 * 60 * 60 * 1000) // 12hrs
    });

    // 3. Enviar evento a ms-payment para procesar pago
    publishMessage('payment.process', {
      orderId: order._id,
      totalAmount: order.totalAmount,
      paymentMethod: order.paymentMethod,
      user_id: order.user_id,
      user_id: order.user_id
    });

    return order;
  }

  async listOrders() {
    return this.orderRepo.findAll();
  }
}

export default OrderService;
