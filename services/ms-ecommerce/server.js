import dotenv from 'dotenv';
import { app, connectDB } from './src/app.js';

dotenv.config();

const PORT = process.env.PORT || 3002;

connectDB().then(() => {
  app.listen(PORT, () => console.log(`Ecommerce MS running on port ${PORT}`));
});