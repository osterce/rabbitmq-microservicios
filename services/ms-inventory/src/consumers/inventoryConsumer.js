import { getChannel } from '../config/rabbitmq.js';

export const startInventoryConsumer = (inventoryService) => {
  const channel = getChannel();

  // Consumer para reservas
  channel.consume('inventory.reserve', async (msg) => {
    try {
      const data = JSON.parse(msg.content.toString());
      console.log('📩 Evento recibido en ms-inventory (RESERVE):', data);

      await inventoryService.reserveItems(data);

      channel.ack(msg);
    } catch (error) {
      console.error('Error procesando reserva de inventario:', error.message);
      channel.nack(msg, false, false);
    }
  });

  // Consumer para confirmación/cancelación
  channel.consume('inventory.confirm', async (msg) => {
    try {
      const data = JSON.parse(msg.content.toString());
      console.log('📩 Evento recibido en ms-inventory (CONFIRM):', data);

      if (data.status === 'success') {
        await inventoryService.confirmReservation(data.orderId);
      } else {
        await inventoryService.cancelReservation(data.orderId);
      }

      channel.ack(msg);
    } catch (error) {
      console.error('Error procesando confirmación/cancelación de inventario:', error.message);
      channel.nack(msg, false, false);
    }
  });

  console.log('Consumers de inventory.reserve y inventory.confirm iniciados');
};
