import amqp from 'amqplib';

let channel = null;

export const connectRabbitMQ = async () => {
  try {
    const connection = await amqp.connect(process.env.RABBITMQ_URL || 'amqp://admin:admin@rabbitmq:5672');
    channel = await connection.createChannel();

    // Asegurar la cola para procesamiento de pago
    await channel.assertQueue('payment.process', { durable: true });
    await channel.assertQueue('inventory.confirm', { durable: true });

    console.log('Connected to RabbitMQ - payment');

    return channel;
  } catch (error) {
    console.error('RabbitMQ connection error:', error);
    process.exit(1);
  }
};

export const getChannel = () => channel;
