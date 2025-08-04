import { getChannel } from '../config/rabbitmq.js';
import Payment from '../models/paymentModel.js';
import PaymentRepository from '../repositories/paymentRepository.js';
import PaymentService from '../services/paymentService.js';

// Instanciamos el servicio para usarlo en el consumidor
const paymentRepo = new PaymentRepository(Payment);
const paymentService = new PaymentService(paymentRepo);

export const startPaymentConsumer = () => {
  const channel = getChannel();

  channel.consume('payment.process', async (msg) => {
    try {
      const data = JSON.parse(msg.content.toString());

      console.log('📩 Evento recibido en ms-payment:', data);
      console.log(`Procesando pago de $${data.totalAmount} para orden ${data.orderId}`);

      // Guardar pago usando la lógica de par/impar
      const result = await paymentService.createPayment(data);
      console.log('Resultado del procesamiento:', result);

      channel.ack(msg);
    } catch (error) {
      console.error('Error procesando mensaje de pago:', error);
      channel.nack(msg, false, false);
    }
  });

  console.log('Consumer de payment.process iniciado');
};
