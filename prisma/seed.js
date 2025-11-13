const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');
const prisma = new PrismaClient();

async function main() {
console.log('');
console.log('');
  console.log('🌱 Iniciando seed...');

  await prisma.movimentacao.deleteMany();
  await prisma.usuario.deleteMany();
  await prisma.sorvete.deleteMany();

  console.log('🧹 Dados antigos removidos.');

  const usuarios = await prisma.usuario.createMany({
    data: [
      { nome: 'admin', senha: bcrypt.hashSync('123', 10) },
      { nome: 'alejandra', senha: bcrypt.hashSync('123a', 10) },
      { nome: 'bruna', senha: bcrypt.hashSync('123b', 10) },
      { nome: 'marcelo', senha: bcrypt.hashSync('123m', 10) },
      { nome: 'thiago', senha: bcrypt.hashSync('123t', 10) },
    ],
  });

  console.log('👤 Usuários criados.');

  const sorvetes = await prisma.sorvete.createMany({
    data: [
      { nome: 'Iogurte com Amarena', estoque_minimo: 10 },
      { nome: 'Ninho Trufado', estoque_minimo: 15 },
      { nome: 'Pistache', estoque_minimo: 20 },
      { nome: 'Avelã', estoque_minimo: 25 },
      { nome: 'Chiclete', estoque_minimo: 30 },
    ],
  });

  console.log('🍦 Sorvetes criados.');

}

main()
  .then(() => console.log('✅ Seed concluído com sucesso!'))
  .catch((e) => {
    console.error('❌ Erro no seed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });