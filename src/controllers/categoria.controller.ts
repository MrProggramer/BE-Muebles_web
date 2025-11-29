import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export class CategoriaController {
  // Obtener todas las categorías con conteo de productos
  static async getAll(req: Request, res: Response) {
    try {
      const categorias = await prisma.categoria.findMany({
        orderBy: {
          nombre: 'asc',
        },
      });

      // Obtener conteo de productos por categoría
      const categoriasConConteo = await Promise.all(
        categorias.map(async (categoria) => {
          const cantidadProductos = await prisma.producto.count({
            where: {
              categoria: categoria.nombre,
              activo: true,
            },
          });

          return {
            ...categoria,
            cantidadProductos,
          };
        })
      );

      res.json({
        success: true,
        data: categoriasConConteo,
      });
    } catch (error) {
      console.error('Error al obtener categorías:', error);
      res.status(500).json({
        success: false,
        error: 'Error al obtener las categorías',
      });
    }
  }
}

