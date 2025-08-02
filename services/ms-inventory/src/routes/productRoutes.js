import { Router } from 'express';

const productRoutes = (controller) => {
  const router = Router();
  router.get('/', controller.getAll);
  router.post('/', controller.create);
  return router;
};

export default productRoutes;