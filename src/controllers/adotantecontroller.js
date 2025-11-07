const prisma = require('../prisma/client');
const { z } = require('zod');

const createAdotanteSchema = z.object({
  nome: z.string().min(1, 'Nome obrigatório'),
  email: z.string().email('Email inválido'),
  telefone: z.string().optional(),
  morada: z.string().optional(),
});

exports.listarAdotantes = async (req, res, next) => {
  try {
    const adotantes = await prisma.adotante.findMany({
      include: { adocoes: true },
    });
    res.json({ success: true, data: adotantes });
  } catch (err) {
    next(err);
  }
};

exports.criarAdotante = async (req, res, next) => {
  try {
    const data = createAdotanteSchema.parse(req.body);
    const adotante = await prisma.adotante.create({ data });
    res.status(201).json({ success: true, data: adotante });
  } catch (err) {
    if (err.code === 'P2002')
      return next({ statusCode: 409, message: 'Email já registado' });
    if (err.name === 'ZodError')
      return next({ statusCode: 400, message: err.errors.map(e => e.message).join(', ') });
    next(err);
  }
};


