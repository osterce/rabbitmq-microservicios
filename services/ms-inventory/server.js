import dotenv from 'dotenv';
import { app, connectDB } from './src/app.js';

dotenv.config();

const PORT = process.env.PORT || 3001;

connectDB().then(() => {
  app.listen(PORT, () => console.log(`Inventory MS running on port ${PORT}`));
});