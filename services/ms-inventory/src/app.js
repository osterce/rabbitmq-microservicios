import express from 'express';
import cors from 'cors';

import connectDB from './config/db.js';
import Product from './models/productModel.js';
import { Reservation } from './models/reservationModel.js';
import ProductRepository from './repositories/productRepository.js';
import ProductService from './services/productService.js';
import InventoryService from './services/inventoryService.js';
import ProductController from './controllers/productController.js';
import productRoutes from './routes/productRoutes.js';

const app = express();
// CORS config (ajusta según tu entorno)

app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true
}));

app.use(express.json());

// Inyección de dependencias
const productRepo = new ProductRepository(Product);
const productService = new ProductService(productRepo);
const inventoryService = new InventoryService(Reservation, Product);
const productController = new ProductController(productService);

app.use('/products', productRoutes(productController));

export { app, connectDB, inventoryService };