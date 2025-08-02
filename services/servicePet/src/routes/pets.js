const express = require('express');
const router = express.Router();

module.exports = (petController) => {
    router.post('/', petController.createPet);
    router.get('/', petController.getAllPets);
    router.get('/:id', petController.getPetById);
    router.put('/:id', petController.updatePet);
    router.delete('/:id', petController.deletePet);
    return router;
};