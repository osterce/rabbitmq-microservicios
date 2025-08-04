class OrderService {
  constructor(orderRepo) {
    this.orderRepo = orderRepo;
  }

  async createOrder(data) {
    return this.orderRepo.create(data);
  }

  async listOrders() {
    return this.orderRepo.findAll();
  }
}

export default OrderService;