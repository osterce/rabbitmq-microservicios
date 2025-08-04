import { Router } from 'express';

const orderRoutes = (controller) => {
  const router = Router();
  router.post('/', controller.create);
  router.get('/', controller.list);
  return router;
};

export default orderRoutes;