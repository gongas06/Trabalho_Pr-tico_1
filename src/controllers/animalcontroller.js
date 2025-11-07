const prisma = require('../prisma/client');
const { z } = require('zod');

const createAnimalSchema = z.object({
  nome: z.string().min(1, 'Nome obrigatório'),
  especie: z.string().min(1, 'Espécie obrigatória'),
  raca: z.string().optional(),
  idade: z.preprocess(val => (val ? Number(val) : undefined), z.number().int().nonnegative().optional()),
  estadoSaude: z.string().optional(),
});

exports.listarAnimais = async (req, res, next) => {
  try {
    const animais = await prisma.animal.findMany({
      include: { fotos: true, historico: true },
    });
    res.json({ success: true, data: animais });
  } catch (err) {
    next(err);
  }
};

exports.criarAnimal = async (req, res, next) => {
  try {
    const data = createAnimalSchema.parse(req.body);
    const animal = await prisma.animal.create({ data });
    res.status(201).json({ success: true, data: animal });
  } catch (err) {
    if (err.name === 'ZodError')
      return next({ statusCode: 400, message: err.errors.map(e => e.message).join(', ') });
    next(err);
  }
};
