import express from 'express';
import cors from 'cors';

import connectDB from './config/db.js';
import Order from './models/orderModel.js';
import OrderRepository from './repositories/orderRepository.js';
import OrderService from './services/orderService.js';
import OrderController from './controllers/orderController.js';
import orderRoutes from './routes/orderRoutes.js';

const app = express();

app.use(cors({
  origin: 'http://localhost:5173',
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  credentials: true }));
app.use(express.json());

// DI e IoC manual
const orderRepo = new OrderRepository(Order);
const orderService = new OrderService(orderRepo);
const orderController = new OrderController(orderService);

app.use('/orders', orderRoutes(orderController));

export { app, connectDB };