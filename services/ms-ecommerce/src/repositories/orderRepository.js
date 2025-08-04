class OrderRepository {
  constructor(OrderModel) {
    this.Order = OrderModel;
  }

  async create(orderData) {
    return this.Order.create(orderData);
  }

  async findAll() {
    return this.Order.find();
  }
}

export default OrderRepository;