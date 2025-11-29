import { Request, Response } from 'express';
import { PrismaClient } from '@prisma/client';
import {
  CreateProductoSchema,
  UpdateProductoSchema,
  ProductoFilters,
} from '../types/producto.types';

const prisma = new PrismaClient();

export class ProductoController {
  // Obtener todos los productos con filtros opcionales
  static async getAll(req: Request, res: Response) {
    try {
      const {
        categoria,
        subcategoria,
        enOferta,
        destacado,
        nuevo,
        precioMin,
        precioMax,
        marca,
        color,
        search,
        limit = '50',
        page = '1',
      } = req.query as any;

      const filters: any = {
        activo: true, // Solo productos activos
      };

      // Aplicar filtros
      if (categoria) filters.categoria = categoria;
      if (subcategoria) filters.subcategoria = subcategoria;
      if (marca) filters.marca = marca;
      if (color) filters.color = color;
      if (enOferta !== undefined) filters.enOferta = enOferta === 'true';
      if (destacado !== undefined) filters.destacado = destacado === 'true';
      if (nuevo !== undefined) filters.nuevo = nuevo === 'true';

      // Filtro de precio
      if (precioMin || precioMax) {
        filters.precio = {};
        if (precioMin) filters.precio.gte = parseFloat(precioMin);
        if (precioMax) filters.precio.lte = parseFloat(precioMax);
      }

      // Búsqueda por texto
      if (search) {
        filters.OR = [
          { nombre: { contains: search, mode: 'insensitive' } },
          { descripcion: { contains: search, mode: 'insensitive' } },
        ];
      }

      // Calcular paginación
      const limitNum = parseInt(limit);
      const pageNum = parseInt(page);
      const skip = (pageNum - 1) * limitNum;

      const [productos, total] = await Promise.all([
        prisma.producto.findMany({
          where: filters,
          take: limitNum,
          skip: skip,
          orderBy: {
            createdAt: 'desc',
          },
        }),
        prisma.producto.count({ where: filters }),
      ]);

      const totalPages = Math.ceil(total / limitNum);

      res.json({
        success: true,
        data: productos,
        pagination: {
          total,
          page: pageNum,
          limit: limitNum,
          totalPages,
        },
      });
    } catch (error) {
      console.error('Error al obtener productos:', error);
      res.status(500).json({
        success: false,
        error: 'Error al obtener los productos',
      });
    }
  }

  // Obtener un producto por ID
  static async getById(req: Request, res: Response) {
    try {
      const { id } = req.params;

      const producto = await prisma.producto.findUnique({
        where: { id },
      });

      if (!producto) {
        return res.status(404).json({
          success: false,
          error: 'Producto no encontrado',
        });
      }

      res.json({
        success: true,
        data: producto,
      });
    } catch (error) {
      console.error('Error al obtener producto:', error);
      res.status(500).json({
        success: false,
        error: 'Error al obtener el producto',
      });
    }
  }

  // Crear un nuevo producto
  static async create(req: Request, res: Response) {
    try {
      const validatedData = CreateProductoSchema.parse(req.body);

      const producto = await prisma.producto.create({
        data: validatedData,
      });

      res.status(201).json({
        success: true,
        data: producto,
        message: 'Producto creado exitosamente',
      });
    } catch (error: any) {
      console.error('Error al crear producto:', error);
      
      if (error.name === 'ZodError') {
        return res.status(400).json({
          success: false,
          error: 'Datos de entrada inválidos',
          details: error.errors,
        });
      }

      res.status(500).json({
        success: false,
        error: 'Error al crear el producto',
      });
    }
  }

  // Actualizar un producto
  static async update(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const validatedData = UpdateProductoSchema.parse(req.body);

      const producto = await prisma.producto.update({
        where: { id },
        data: validatedData,
      });

      res.json({
        success: true,
        data: producto,
        message: 'Producto actualizado exitosamente',
      });
    } catch (error: any) {
      console.error('Error al actualizar producto:', error);

      if (error.name === 'ZodError') {
        return res.status(400).json({
          success: false,
          error: 'Datos de entrada inválidos',
          details: error.errors,
        });
      }

      if (error.code === 'P2025') {
        return res.status(404).json({
          success: false,
          error: 'Producto no encontrado',
        });
      }

      res.status(500).json({
        success: false,
        error: 'Error al actualizar el producto',
      });
    }
  }

  // Eliminar un producto (soft delete)
  static async delete(req: Request, res: Response) {
    try {
      const { id } = req.params;

      // Soft delete - solo desactivar
      const producto = await prisma.producto.update({
        where: { id },
        data: { activo: false },
      });

      res.json({
        success: true,
        data: producto,
        message: 'Producto eliminado exitosamente',
      });
    } catch (error: any) {
      console.error('Error al eliminar producto:', error);

      if (error.code === 'P2025') {
        return res.status(404).json({
          success: false,
          error: 'Producto no encontrado',
        });
      }

      res.status(500).json({
        success: false,
        error: 'Error al eliminar el producto',
      });
    }
  }

  // Obtener categorías únicas
  static async getCategories(req: Request, res: Response) {
    try {
      const categorias = await prisma.producto.findMany({
        where: { activo: true },
        select: {
          categoria: true,
          subcategoria: true,
        },
        distinct: ['categoria'],
      });

      // Agrupar subcategorías por categoría
      const categoriasAgrupadas = categorias.reduce((acc: any, item) => {
        if (!acc[item.categoria]) {
          acc[item.categoria] = [];
        }
        if (item.subcategoria && !acc[item.categoria].includes(item.subcategoria)) {
          acc[item.categoria].push(item.subcategoria);
        }
        return acc;
      }, {});

      res.json({
        success: true,
        data: categoriasAgrupadas,
      });
    } catch (error) {
      console.error('Error al obtener categorías:', error);
      res.status(500).json({
        success: false,
        error: 'Error al obtener las categorías',
      });
    }
  }

  // Obtener productos destacados
  static async getFeatured(req: Request, res: Response) {
    try {
      const limit = req.query.limit ? parseInt(req.query.limit as string) : 8;

      const productos = await prisma.producto.findMany({
        where: {
          activo: true,
          destacado: true,
        },
        take: limit,
        orderBy: {
          createdAt: 'desc',
        },
      });

      res.json({
        success: true,
        data: productos,
      });
    } catch (error) {
      console.error('Error al obtener productos destacados:', error);
      res.status(500).json({
        success: false,
        error: 'Error al obtener productos destacados',
      });
    }
  }

  // Obtener productos en oferta
  static async getOffers(req: Request, res: Response) {
    try {
      const limit = req.query.limit ? parseInt(req.query.limit as string) : 10;

      const productos = await prisma.producto.findMany({
        where: {
          activo: true,
          enOferta: true,
        },
        take: limit,
        orderBy: {
          createdAt: 'desc',
        },
      });

      res.json({
        success: true,
        data: productos,
      });
    } catch (error) {
      console.error('Error al obtener ofertas:', error);
      res.status(500).json({
        success: false,
        error: 'Error al obtener productos en oferta',
      });
    }
  }

  // Obtener productos nuevos
  static async getNew(req: Request, res: Response) {
    try {
      const limit = req.query.limit ? parseInt(req.query.limit as string) : 10;

      const productos = await prisma.producto.findMany({
        where: {
          activo: true,
          nuevo: true,
        },
        take: limit,
        orderBy: {
          createdAt: 'desc',
        },
      });

      res.json({
        success: true,
        data: productos,
      });
    } catch (error) {
      console.error('Error al obtener productos nuevos:', error);
      res.status(500).json({
        success: false,
        error: 'Error al obtener productos nuevos',
      });
    }
  }
}

