import express from 'express';
import connectDB from './config/db.js';
import Product from './models/productModel.js';
import ProductRepository from './repositories/productRepository.js';
import ProductService from './services/productService.js';
import ProductController from './controllers/productController.js';
import productRoutes from './routes/productRoutes.js';

const app = express();
app.use(express.json());

// Inyección de dependencias
const productRepo = new ProductRepository(Product);
const productService = new ProductService(productRepo);
const productController = new ProductController(productService);

app.use('/products', productRoutes(productController));

export { app, connectDB };