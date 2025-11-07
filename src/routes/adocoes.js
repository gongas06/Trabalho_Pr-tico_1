const express = require('express');
const router = express.Router();
const adocaoController = require('../controllers/adocaocontroller');

// Rotas de Adoções
router.get('/', adocaoController.listarAdocoes);
router.post('/', adocaoController.criarAdocao);
router.put('/:id', adocaoController.atualizarEstado);
router.delete('/:id', adocaoController.apagarAdocao);

module.exports = router;
