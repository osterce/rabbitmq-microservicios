class PetController {
    constructor(petService) {
        this.petService = petService;
    }

    createPet = async (req, res) => {
        try {
            const pet = await this.petService.createPet(req.body);
            res.status(201).json(pet);
        } catch (error) {
            res.status(400).json({ message: error.message });
        }
    };

    getAllPets = async (req, res) => {
        try {
            const pets = await this.petService.getAllPets();
            res.status(200).json(pets);
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    };

    getPetById = async (req, res) => {
        try {
            const pet = await this.petService.getPetById(req.params.id);
            if (!pet) return res.status(404).json({ message: 'Pet not found' });
            res.status(200).json(pet);
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    };

    updatePet = async (req, res) => {
        try {
            const pet = await this.petService.updatePet(req.params.id, req.body);
            if (!pet) return res.status(404).json({ message: 'Pet not found' });
            res.status(200).json(pet);
        } catch (error) {
            res.status(400).json({ message: error.message });
        }
    };

    deletePet = async (req, res) => {
        try {
            const pet = await this.petService.deletePet(req.params.id);
            if (!pet) return res.status(404).json({ message: 'Pet not found' });
            res.status(200).json({ message: 'Pet deleted successfully' });
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    };
}

module.exports = PetController;