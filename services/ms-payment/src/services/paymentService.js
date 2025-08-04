import { publishToInventory } from '../publishers/inventoryPublisher.js';

export default class PaymentService {
  constructor(paymentRepository) {
    this.paymentRepository = paymentRepository;
  }

  async createPayment(paymentData) {
    const userId = Number(paymentData.user_id);

    if (isNaN(userId)) {
      return { status: 'error', message: 'Invalid user_id' };
    }

    const isEven = userId % 2 === 0;

    let status;
    let message;

    if (!isEven) {
      status = 'rejected';
      message = 'Payment rejected: user_id is odd';
    } else {
      // Generar transactionId y guardar pago
      const transactionId = `TX-${Date.now()}`;
      const payment = await this.paymentRepository.create({
        ...paymentData,
        transactionId,
      });

      status = 'success';
      message = payment;
    }

    // Publicar resultado a ms-inventory
    await publishToInventory({
      orderId: paymentData.orderId,
      status
    });

    return { status, data: message };
  }

  async getAllPayments() {
    return this.paymentRepository.findAll();
  }
}
