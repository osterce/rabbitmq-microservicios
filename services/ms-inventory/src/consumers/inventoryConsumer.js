import { getChannel } from '../config/rabbitmq.js';

export const startInventoryConsumer = () => {
  const channel = getChannel();

  channel.consume('inventory.reserve', async (msg) => {
    try {
      const data = JSON.parse(msg.content.toString());

      console.log('📩 Evento recibido en ms-inventory:', data);
      // Aquí va la lógica para reservar stock:
      // 1. Buscar productos en DB
      // 2. Verificar disponibilidad
      // 3. Disminuir stock temporal o marcar como reservado
      // 4. Guardar reserva con expiración 24 hrs

      // Confirmar mensaje
      channel.ack(msg);
    } catch (error) {
      console.error('Error procesando mensaje de reserva:', error);
      channel.nack(msg, false, false); // Rechazar mensaje
    }
  });

  console.log('Consumer de inventory.reserve iniciado');
};
