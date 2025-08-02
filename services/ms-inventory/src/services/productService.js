class ProductService {
  constructor(productRepository) {
    this.productRepo = productRepository;
  }

  async listProducts() {
    return this.productRepo.findAll();
  }

  async addProduct(data) {
    return this.productRepo.create(data);
  }
}

export default ProductService;