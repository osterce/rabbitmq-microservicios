import { Router } from 'express';

const paymentRoutes = (controller) => {
  const router = Router();
  router.post('/', controller.processPayment);
  router.get('/', controller.listPayments);
  return router;
};

export default paymentRoutes;
