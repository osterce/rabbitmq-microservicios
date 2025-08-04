class PaymentRepository {
  constructor(PaymentModel) {
    this.Payment = PaymentModel;
  }

  async create(paymentData) {
    return this.Payment.create(paymentData);
  }

  async findAll() {
    return this.Payment.find();
  }
}

export default PaymentRepository;
