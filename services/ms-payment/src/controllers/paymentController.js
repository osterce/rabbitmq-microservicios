class PaymentController {
  constructor(paymentService) {
    this.paymentService = paymentService;
  }

  processPayment = async (req, res) => {
  try {
    const result = await this.paymentService.createPayment(req.body);
    return res.status(200).json(result);
  } catch (err) {
    return res.status(500).json({ status: 'error', message: 'Payment processing failed' });
  }
};


  listPayments = async (req, res) => {
    try {
      const payments = await this.paymentService.getAllPayments();
      return res.status(200).json({ status: 'success', data: payments });
    } catch (err) {
      return res.status(500).json({ status: 'error', message: 'Failed to fetch payments' });
    }
  };
}

export default PaymentController;
