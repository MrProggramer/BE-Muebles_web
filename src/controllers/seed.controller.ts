import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export class SeedController {
  static async executeSeed(req: Request, res: Response) {
    try {
      console.log('🌱 Iniciando seed de la base de datos...');

      // Limpiar datos existentes
      await prisma.producto.deleteMany();
      await prisma.categoria.deleteMany();

      // Crear categorías
      const categorias = await prisma.categoria.createMany({
        data: [
          { nombre: 'Sala', descripcion: 'Muebles para sala de estar', icono: 'sofa' },
          { nombre: 'Dormitorio', descripcion: 'Muebles para dormitorio', icono: 'bed' },
          { nombre: 'Comedor', descripcion: 'Muebles para comedor', icono: 'table' },
          { nombre: 'Oficina', descripcion: 'Muebles para oficina y estudio', icono: 'desk' },
          { nombre: 'Decoración', descripcion: 'Elementos decorativos', icono: 'lamp' },
          { nombre: 'Exterior', descripcion: 'Muebles para jardín y terraza', icono: 'tree' },
        ],
      });

      console.log(`✅ Se crearon ${categorias.count} categorías`);

      // Crear algunos productos de ejemplo
      const productos = await prisma.producto.createMany({
        data: [
          {
            nombre: 'Sofá Moderno 3 Cuerpos',
            descripcion: 'Sofá de 3 cuerpos con diseño moderno y elegante.',
            precio: 45900,
            precioAnterior: 52900,
            categoria: 'Sala',
            subcategoria: 'Sofás',
            marca: 'ConfortPlus',
            material: 'Tela y Madera',
            color: 'Gris',
            dimensiones: '220x90x85 cm',
            peso: 65,
            stock: 8,
            imagenes: ['https://images.unsplash.com/photo-1555041469-a586c61ea9bc'],
            destacado: true,
            enOferta: true,
            nuevo: false,
            activo: true,
          },
          {
            nombre: 'Cama Queen Size',
            descripcion: 'Cama matrimonial queen size con elegante respaldo.',
            precio: 68500,
            categoria: 'Dormitorio',
            subcategoria: 'Camas',
            marca: 'DreamRest',
            material: 'Madera',
            color: 'Beige',
            dimensiones: '160x200 cm',
            stock: 5,
            imagenes: ['https://images.unsplash.com/photo-1505693416388-ac5ce068fe85'],
            destacado: true,
            nuevo: true,
            activo: true,
          },
        ],
      });

      console.log(`✅ Se crearon ${productos.count} productos`);

      res.json({
        success: true,
        message: `Seed ejecutado correctamente. ${categorias.count} categorías y ${productos.count} productos creados.`,
        note: 'Por favor elimina este endpoint después de usar.',
      });
    } catch (error) {
      console.error('❌ Error en el seed:', error);
      res.status(500).json({
        success: false,
        error: 'Error al ejecutar el seed',
        details: error instanceof Error ? error.message : 'Unknown error',
      });
    }
  }
}

