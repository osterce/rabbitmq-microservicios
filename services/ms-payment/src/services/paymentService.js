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

    if (!isEven) {
      return { status: 'rejected', message: 'Payment rejected: user_id is odd' };
    }

    // Generar transactionId
    const transactionId = `TX-${Date.now()}`;
    const payment = await this.paymentRepository.create({
      ...paymentData,
      transactionId,
    });

    return { status: 'success', data: payment };
  }

  async getAllPayments() {
    return this.paymentRepository.findAll();
  }
}
