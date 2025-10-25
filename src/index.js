import express from 'express';
import userRoutes from './routes/userRoutes.js';
import { keepDatabaseAlive } from './config/keepAlive.js';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use('/users', userRoutes);

keepDatabaseAlive(); // Mantiene activa la conexión con Supabase, ya que en la version gratuita se desconecta por 30 seg de inactividad.

app.get('/', (req, res) => {
  res.send('Servidor Express + Prisma funcionando correctamente');
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en puerto ${PORT}`);
});