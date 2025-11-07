const prisma = require('../prisma/client');
const { z } = require('zod');

const createAdocaoSchema = z.object({
  adotanteId: z.preprocess(val => Number(val), z.number().int().positive()),
  animalId: z.preprocess(val => Number(val), z.number().int().positive()),
});

exports.listarAdocoes = async (req, res, next) => {
  try {
    const adocoes = await prisma.adocao.findMany({
      include: { adotante: true, animal: true },
    });
    res.json({ success: true, data: adocoes });
  } catch (err) {
    next(err);
  }
};

exports.criarAdocao = async (req, res, next) => {
  try {
    const data = createAdocaoSchema.parse(req.body);

    const animal = await prisma.animal.findUnique({ where: { id: data.animalId } });
    if (!animal) return next({ statusCode: 404, message: 'Animal não encontrado' });
    if (!animal.disponivel) return next({ statusCode: 400, message: 'Animal já adotado' });

    const [adocao] = await prisma.$transaction([
      prisma.adocao.create({
        data: {
          adotanteId: data.adotanteId,
          animalId: data.animalId,
        },
        include: { adotante: true, animal: true },
      }),
      prisma.animal.update({
        where: { id: data.animalId },
        data: { disponivel: false },
      }),
    ]);

    res.status(201).json({ success: true, data: adocao });
  } catch (err) {
    if (err.name === 'ZodError')
      return next({ statusCode: 400, message: err.errors.map(e => e.message).join(', ') });
    next(err);
  }
};
