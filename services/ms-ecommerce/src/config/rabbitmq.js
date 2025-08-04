import amqp from 'amqplib';

let channel = null;

export const connectRabbitMQ = async () => {
  try {
    // Conexión a RabbitMQ
    const connection = await amqp.connect(process.env.RABBITMQ_URL || 'amqp://admin:admin@rabbitmq:5672');
    channel = await connection.createChannel();

    // Declarar colas que usaremos
    await channel.assertQueue('inventory.reserve', { durable: true });
    await channel.assertQueue('payment.process', { durable: true });

    console.log('Connected to RabbitMQ - ecommerce');
  } catch (error) {
    console.error('RabbitMQ connection error:', error);
    process.exit(1);
  }
};

// Función para publicar mensajes
export const publishMessage = (queue, message) => {
  if (!channel) {
    throw new Error('RabbitMQ channel is not initialized');
  }
  channel.sendToQueue(queue, Buffer.from(JSON.stringify(message)), {
    persistent: true
  });
};