const prisma = require('../prisma/client');

// Listar adotantes
exports.listarAdotantes = async (req, res, next) => {
  try {
    const adotantes = await prisma.adotante.findMany({
      include: { adocoes: true },
    });
    res.json(adotantes);
  } catch (err) {
    next(err);
  }
};

// Criar adotante
exports.criarAdotante = async (req, res, next) => {
  try {
    const { nome, email, telefone, morada } = req.body;

    const adotante = await prisma.adotante.create({
      data: { nome, email, telefone, morada },
    });

    res.status(201).json(adotante);
  } catch (err) {
    next(err);
  }
};

// Atualizar adotante
exports.atualizarAdotante = async (req, res, next) => {
  try {
    const id = parseInt(req.params.id);
    const { nome, email, telefone, morada } = req.body;

    const adotante = await prisma.adotante.update({
      where: { id },
      data: { nome, email, telefone, morada },
    });

    res.json(adotante);
  } catch (err) {
    if (err.code === 'P2025')
      return res.status(404).json({ error: 'Adotante não encontrado' });
    next(err);
  }
};

// Apagar adotante
exports.apagarAdotante = async (req, res, next) => {
  try {
    const id = parseInt(req.params.id);

    await prisma.adotante.delete({
      where: { id },
    });

    res.json({ message: 'Adotante removido com sucesso' });
  } catch (err) {
    if (err.code === 'P2025')
      return res.status(404).json({ error: 'Adotante não encontrado' });
    next(err);
  }
};
