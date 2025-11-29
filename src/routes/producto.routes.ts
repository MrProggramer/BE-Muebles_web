import { Router } from 'express';
import { ProductoController } from '../controllers/producto.controller';

const router = Router();

// Rutas especiales (deben ir antes de las rutas con parámetros)
router.get('/categorias', ProductoController.getCategories);
router.get('/destacados', ProductoController.getFeatured);
router.get('/ofertas', ProductoController.getOffers);
router.get('/nuevos', ProductoController.getNew);

// Rutas CRUD básicas
router.get('/', ProductoController.getAll);
router.get('/:id', ProductoController.getById);
router.post('/', ProductoController.create);
router.put('/:id', ProductoController.update);
router.delete('/:id', ProductoController.delete);

export default router;

