const express = require('express');
const router = express.Router();
const MedicationController = require('../controllers/medicationController');
const authenticateToken = require('../middleware/auth');

// All medication routes are protected
router.use(authenticateToken);

router.get('/', MedicationController.getAllMedications);
router.get('/:id', MedicationController.getMedicationById);
router.post('/', MedicationController.createMedication);
router.put('/:id', MedicationController.updateMedication);
router.delete('/:id', MedicationController.deleteMedication);

module.exports = router;
