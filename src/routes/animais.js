const express = require('express');
const router = express.Router();
const { listarAnimais, criarAnimal } = require('../controllers/animalController');

router.get('/', listarAnimais);
router.post('/', criarAnimal);

module.exports = router;
