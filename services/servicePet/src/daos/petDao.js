
const Pet = require('../models/pet.js');

class PetDao {
    async createPet(petData) {
        const pet = new Pet(petData);
        return await pet.save();
    }

    async getAllPets() {
        return await Pet.find();
    }

    async getPetById(id) {
        return await Pet.findById(id);
    }

    async updatePet(id, petData) {
        return await Pet.findByIdAndUpdate(id, petData, { new: true });
    }

    async deletePet(id) {
        return await Pet.findByIdAndDelete(id);
    }
}

module.exports = PetDao;
