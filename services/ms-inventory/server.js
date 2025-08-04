import dotenv from 'dotenv';
import { app, connectDB, inventoryService } from './src/app.js';
import { connectRabbitMQ } from './src/config/rabbitmq.js';
import { startInventoryConsumer } from './src/consumers/inventoryConsumer.js';

dotenv.config();

const PORT = process.env.PORT || 3001;

const startServer = async () => {
  await connectDB();

  // Conectar a RabbitMQ
  await connectRabbitMQ();

  // Iniciar consumidor
  startInventoryConsumer(inventoryService);

  // Verificar reservas expiradas cada minuto
  setInterval(() => {
    inventoryService.checkExpiredReservations();
  }, 60 * 1000);

  app.listen(PORT, () => console.log(`Inventory MS running on port ${PORT}`));
};

startServer();
