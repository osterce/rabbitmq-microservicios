import { getChannel } from '../config/rabbitmq.js';

export const publishToInventory = async (message) => {
  const channel = getChannel();
  if (!channel) {
    throw new Error('RabbitMQ channel not initialized');
  }

  await channel.assertQueue('inventory.confirm', { durable: true });
  channel.sendToQueue('inventory.confirm', Buffer.from(JSON.stringify(message)), {
    persistent: true
  });

  console.log('📤 Mensaje enviado a inventory.confirm:', message);
};
