import dotenv from 'dotenv';
import { app, connectDB } from './src/app.js';
import { connectRabbitMQ } from './src/config/rabbitmq.js';
import { startPaymentConsumer } from './src/consumers/paymentConsumer.js';

dotenv.config();

const PORT = process.env.PORT || 3003;

const startServer = async () => {
  await connectDB();

  // Conectar a RabbitMQ
  await connectRabbitMQ();

  // Iniciar consumidor de pagos
  startPaymentConsumer();

  app.listen(PORT, () => console.log(`Payment MS running on port ${PORT}`));
};

startServer();
