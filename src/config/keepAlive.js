import prisma from './prismaClient.js';

export const keepDatabaseAlive = () => {
  setInterval(async () => {
    try {
      await prisma.$queryRaw`SELECT 1`;
      console.log('✅ Conexión Prisma activa');
    } catch (err) {
      console.error('⚠️ Error manteniendo la conexión:', err.message);
    }
  }, 30000); // cada 30 segundos
};