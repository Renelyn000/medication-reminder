const Medication = require('../models/Medication');

class MedicationController {
    static async getAllMedications(req, res) {
        try {
            const userId = req.userId;
            const medications = await Medication.getAll(userId);
            res.json(medications);
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    }

    static async getMedicationById(req, res) {
        try {
            const { id } = req.params;
            const medication = await Medication.findById(id);
            
            if (!medication) {
                return res.status(404).json({ message: 'Medication not found' });
            }

            // Check if the medication belongs to the authenticated user
            if (medication.userId !== req.userId) {
                return res.status(403).json({ message: 'Access denied' });
            }

            res.json(medication);
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    }

    static async createMedication(req, res) {
        try {
            const userId = req.userId;
            const medicationData = {
                ...req.body,
                userId
            };

            const newMedication = await Medication.create(medicationData);
            res.status(201).json(newMedication);
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    }

    static async updateMedication(req, res) {
        try {
            const { id } = req.params;
            
            // First check if medication exists and belongs to user
            const existingMedication = await Medication.findById(id);
            if (!existingMedication) {
                return res.status(404).json({ message: 'Medication not found' });
            }

            if (existingMedication.userId !== req.userId) {
                return res.status(403).json({ message: 'Access denied' });
            }

            const updatedMedication = await Medication.update(id, req.body);
            res.json(updatedMedication);
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    }

    static async deleteMedication(req, res) {
        try {
            const { id } = req.params;
            
            // First check if medication exists and belongs to user
            const existingMedication = await Medication.findById(id);
            if (!existingMedication) {
                return res.status(404).json({ message: 'Medication not found' });
            }

            if (existingMedication.userId !== req.userId) {
                return res.status(403).json({ message: 'Access denied' });
            }

            await Medication.delete(id);
            res.json({ message: 'Medication deleted successfully' });
        } catch (error) {
            res.status(500).json({ message: error.message });
        }
    }
}

module.exports = MedicationController;
