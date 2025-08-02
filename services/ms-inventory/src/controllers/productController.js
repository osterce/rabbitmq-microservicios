class ProductController {
  constructor(productService) {
    this.productService = productService;
  }

  getAll = async (req, res) => {
    const products = await this.productService.listProducts();
    res.json(products);
  };

  create = async (req, res) => {
    const product = await this.productService.addProduct(req.body);
    res.status(201).json(product);
  };
}

export default ProductController;