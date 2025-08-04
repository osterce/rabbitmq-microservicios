import dotenv from 'dotenv';
import { app, connectDB } from './src/app.js';
import { connectRabbitMQ } from './src/config/rabbitmq.js';

dotenv.config();

const PORT = process.env.PORT || 3002;

const startServer = async () => {
  await connectDB();
  await connectRabbitMQ(); // Inicializar RabbitMQ

  app.listen(PORT, () => console.log(`Ecommerce MS running on port ${PORT}`));
};

startServer();
