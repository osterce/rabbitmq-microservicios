class ProductRepository {
  constructor(ProductModel) {
    this.Product = ProductModel;
  }

  async findAll() {
    return this.Product.find();
  }

  async create(data) {
    return this.Product.create(data);
  }
}

export default ProductRepository;