
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const mongoose = require('mongoose');

// Importa las clases y la función de rutas
const PetDao = require('./daos/petDao');
const PetService = require('./services/petService');
const PetController = require('./controllers/petController');
const petRoutes = require('./routes/pets');
const storeRoutes = require('./routes/store');

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// --- Composition Root ---
// Aquí es donde "cableamos" nuestras dependencias.
const petDao = new PetDao();
const petService = new PetService(petDao);
const petController = new PetController(petService);

// Inyectamos el controlador en las rutas
const petRouter = petRoutes(petController);

app.use('/api/pets', petRouter);
app.use('/api/store', storeRoutes);

const PORT = process.env.PORT || 7000;

mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log('Connected to MongoDB');
        app.listen(PORT, () => {
            console.log(`Server is running on port ${PORT}`);
        });
    }).catch(err => {
        console.error('Failed to connect to MongoDB', err);
        process.exit(1);
    });
