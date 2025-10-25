import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();
async function connectPrisma() {
  try {
    await prisma.$connect();
    console.log('🟢 Prisma conectado a la base de datos');
  } catch (error) {
    console.error('🔴 Error conectando a Prisma:', error);
  }
}

connectPrisma();
export default prisma;
