import dotenv from 'dotenv';
import { app, connectDB } from './src/app.js';
import { connectRabbitMQ } from './src/config/rabbitmq.js';
import { startInventoryConsumer } from './src/consumers/inventoryConsumer.js';

dotenv.config();

const PORT = process.env.PORT || 3001;

const startServer = async () => {
  await connectDB();

  // Conectar a RabbitMQ
  await connectRabbitMQ();

  // Iniciar consumidor
  startInventoryConsumer();

  app.listen(PORT, () => console.log(`Inventory MS running on port ${PORT}`));
};

startServer();
