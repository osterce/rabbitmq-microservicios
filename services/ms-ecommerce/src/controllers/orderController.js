class OrderController {
  constructor(orderService) {
    this.orderService = orderService;
  }

  create = async (req, res) => {
    try {
      const order = await this.orderService.createOrder(req.body);
      res.status(201).json(order);
    } catch (err) {
      res.status(500).json({ error: 'Failed to create order' });
    }
  };

  list = async (req, res) => {
    try {
      const orders = await this.orderService.listOrders();
      res.json(orders);
    } catch (err) {
      res.status(500).json({ error: 'Failed to fetch orders' });
    }
  };
}

export default OrderController;