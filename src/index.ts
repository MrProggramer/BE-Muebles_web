import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import productoRoutes from './routes/producto.routes';
import categoriaRoutes from './routes/categoria.routes';
import { SeedController } from './controllers/seed.controller';

// Cargar variables de entorno
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;
const FRONTEND_URL = process.env.FRONTEND_URL || 'http://localhost:5173';

// Middlewares
app.use(cors({
  origin: FRONTEND_URL,
  credentials: true,
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Rutas
app.get('/', (req, res) => {
  res.json({
    message: '🛋️ API MueblesPro - Backend de E-commerce',
    version: '1.0.0',
    endpoints: {
      productos: '/api/productos',
      productoDetalle: '/api/productos/:id',
      destacados: '/api/productos/destacados',
      ofertas: '/api/productos/ofertas',
      nuevos: '/api/productos/nuevos',
      categorias: '/api/categorias',
    },
  });
});

app.use('/api/productos', productoRoutes);
app.use('/api/categorias', categoriaRoutes);

// TEMPORAL: Endpoint para ejecutar seed (ELIMINAR después de usar)
app.get('/api/seed-database', SeedController.executeSeed);

// Manejo de rutas no encontradas
app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: 'Ruta no encontrada',
  });
});

// Manejo de errores global
app.use((err: any, req: express.Request, res: express.Response, next: express.NextFunction) => {
  console.error('Error no manejado:', err);
  res.status(500).json({
    success: false,
    error: 'Error interno del servidor',
  });
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
  console.log(`🌐 CORS habilitado para: ${FRONTEND_URL}`);
  console.log(`📚 Documentación en: http://localhost:${PORT}/`);
});

export default app;

