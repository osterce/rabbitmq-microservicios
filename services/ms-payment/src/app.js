import express from 'express';
import cors from 'cors';
import connectDB from './config/db.js';

import Payment from './models/paymentModel.js';
import PaymentRepository from './repositories/paymentRepository.js';
import PaymentService from './services/paymentService.js';
import PaymentController from './controllers/paymentController.js';
import paymentRoutes from './routes/paymentRoutes.js';

const app = express();

app.use(cors({
  origin: 'http://localhost:5173',
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  credentials: true
}));
app.use(express.json());

// Inyección de dependencias
const paymentRepo = new PaymentRepository(Payment);
const paymentService = new PaymentService(paymentRepo);
const paymentController = new PaymentController(paymentService);

app.use('/payments', paymentRoutes(paymentController));

export { app, connectDB };
