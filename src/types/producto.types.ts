import { z } from 'zod';

// Schema de validación para crear un producto
export const CreateProductoSchema = z.object({
  nombre: z.string().min(3, 'El nombre debe tener al menos 3 caracteres'),
  descripcion: z.string().min(10, 'La descripción debe tener al menos 10 caracteres'),
  precio: z.number().positive('El precio debe ser positivo'),
  precioAnterior: z.number().positive().optional(),
  categoria: z.string().min(1, 'La categoría es requerida'),
  subcategoria: z.string().optional(),
  marca: z.string().optional(),
  material: z.string().optional(),
  color: z.string().optional(),
  dimensiones: z.string().optional(),
  peso: z.number().positive().optional(),
  stock: z.number().int().min(0, 'El stock no puede ser negativo').default(0),
  imagenes: z.array(z.string().url('Debe ser una URL válida')),
  destacado: z.boolean().default(false),
  enOferta: z.boolean().default(false),
  nuevo: z.boolean().default(false),
  activo: z.boolean().default(true),
});

// Schema de validación para actualizar un producto
export const UpdateProductoSchema = CreateProductoSchema.partial();

// Tipos inferidos de los schemas
export type CreateProductoInput = z.infer<typeof CreateProductoSchema>;
export type UpdateProductoInput = z.infer<typeof UpdateProductoSchema>;

// Tipos de filtros para búsqueda
export interface ProductoFilters {
  categoria?: string;
  subcategoria?: string;
  enOferta?: boolean;
  destacado?: boolean;
  nuevo?: boolean;
  precioMin?: number;
  precioMax?: number;
  marca?: string;
  color?: string;
  busqueda?: string;
}

