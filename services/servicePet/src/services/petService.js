
class PetService {
    constructor(petDao) {
        this.petDao = petDao;
    }

    async createPet(petData) {
        return await this.petDao.createPet(petData);
    }

    async getAllPets() {
        return await this.petDao.getAllPets();
    }

    async getPetById(id) {
        return await this.petDao.getPetById(id);
    }

    async updatePet(id, petData) {
        return await this.petDao.updatePet(id, petData);
    }

    async deletePet(id) {
        return await this.petDao.deletePet(id);
    }
}

module.exports = PetService;
