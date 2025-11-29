# 🛋️ MueblesPro Backend

Backend API REST para el e-commerce de mueblería MueblesPro, desarrollado con Node.js, TypeScript, Express y Prisma.

## 📋 Características

- ✅ API RESTful completa para gestión de productos
- ✅ Base de datos PostgreSQL con Prisma ORM
- ✅ Validación de datos con Zod
- ✅ TypeScript para type-safety
- ✅ CORS configurado para integración con frontend
- ✅ Filtros avanzados de búsqueda
- ✅ Endpoints especializados (ofertas, destacados, nuevos)
- ✅ Soft delete de productos
- ✅ Seed con datos de ejemplo

## 🚀 Inicio Rápido

### Prerrequisitos

- Node.js v18+ instalado
- PostgreSQL instalado y corriendo
- npm o yarn

### 1. Instalación

```bash
# Instalar dependencias
npm install
```

### 2. Configuración de Base de Datos

Crea una base de datos en PostgreSQL:

```sql
CREATE DATABASE mueblespro;
```

Configura la URL de conexión en el archivo `.env` (ya incluido):

```env
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/mueblespro?schema=public"
```

> ⚠️ **Importante**: Ajusta el usuario, contraseña y puerto según tu configuración de PostgreSQL

### 3. Configurar Variables de Entorno

El archivo `.env` ya está creado con valores por defecto. Modifícalo si es necesario:

```env
PORT=3000
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/mueblespro?schema=public"
FRONTEND_URL="http://localhost:5173"
```

### 4. Ejecutar Migraciones

```bash
# Generar el cliente de Prisma y crear las tablas
npm run prisma:generate
npm run prisma:migrate
```

### 5. Poblar Base de Datos (Opcional)

```bash
# Cargar datos de ejemplo (10 productos)
npm run prisma:seed
```

### 6. Iniciar Servidor

```bash
# Modo desarrollo (con hot-reload)
npm run dev

# Modo producción
npm run build
npm start
```

El servidor estará corriendo en: **http://localhost:3000**

## 📡 Endpoints de la API

### Base URL
```
http://localhost:3000/api/productos
```

### Productos

#### 1. Obtener todos los productos
```http
GET /api/productos
```

**Query Params (todos opcionales):**
- `categoria` - Filtrar por categoría (ej: "Sala", "Dormitorio", "Comedor")
- `subcategoria` - Filtrar por subcategoría
- `marca` - Filtrar por marca
- `color` - Filtrar por color
- `enOferta` - Filtrar productos en oferta (true/false)
- `destacado` - Filtrar productos destacados (true/false)
- `nuevo` - Filtrar productos nuevos (true/false)
- `precioMin` - Precio mínimo
- `precioMax` - Precio máximo
- `busqueda` - Búsqueda por texto en nombre y descripción
- `limit` - Cantidad de resultados (paginación)
- `offset` - Saltar resultados (paginación)

**Ejemplos:**
```bash
# Todos los productos
curl http://localhost:3000/api/productos

# Productos de la categoría Sala
curl http://localhost:3000/api/productos?categoria=Sala

# Productos en oferta con precio entre 10000 y 30000
curl http://localhost:3000/api/productos?enOferta=true&precioMin=10000&precioMax=30000

# Búsqueda por texto
curl http://localhost:3000/api/productos?busqueda=sofá

# Paginación (10 primeros productos)
curl http://localhost:3000/api/productos?limit=10&offset=0
```

**Respuesta:**
```json
{
  "success": true,
  "data": [
    {
      "id": "uuid",
      "nombre": "Sofá Moderno 3 Cuerpos",
      "descripcion": "Sofá de 3 cuerpos...",
      "precio": 45900,
      "precioAnterior": 52900,
      "categoria": "Sala",
      "subcategoria": "Sofás",
      "marca": "ConfortPlus",
      "material": "Tela y Madera",
      "color": "Gris",
      "dimensiones": "220x90x85 cm",
      "peso": 65,
      "stock": 8,
      "imagenes": ["url1", "url2"],
      "destacado": true,
      "enOferta": true,
      "nuevo": false,
      "activo": true,
      "createdAt": "2024-01-01T00:00:00.000Z",
      "updatedAt": "2024-01-01T00:00:00.000Z"
    }
  ],
  "total": 10,
  "limit": 10,
  "offset": 0
}
```

#### 2. Obtener un producto por ID
```http
GET /api/productos/:id
```

**Ejemplo:**
```bash
curl http://localhost:3000/api/productos/uuid-del-producto
```

#### 3. Obtener productos destacados
```http
GET /api/productos/destacados
```

**Query Params:**
- `limit` - Cantidad de resultados (default: 8)

**Ejemplo:**
```bash
curl http://localhost:3000/api/productos/destacados?limit=5
```

#### 4. Obtener productos en oferta
```http
GET /api/productos/ofertas
```

**Query Params:**
- `limit` - Cantidad de resultados (default: 10)

**Ejemplo:**
```bash
curl http://localhost:3000/api/productos/ofertas
```

#### 5. Obtener productos nuevos
```http
GET /api/productos/nuevos
```

**Query Params:**
- `limit` - Cantidad de resultados (default: 10)

#### 6. Obtener categorías
```http
GET /api/productos/categorias
```

Devuelve todas las categorías y sus subcategorías.

**Respuesta:**
```json
{
  "success": true,
  "data": {
    "Sala": ["Sofás", "Racks", "Mesas"],
    "Dormitorio": ["Camas", "Roperos"],
    "Comedor": ["Mesas", "Sillas"],
    "Oficina": ["Escritorios", "Bibliotecas"]
  }
}
```

#### 7. Crear un producto
```http
POST /api/productos
```

**Body (JSON):**
```json
{
  "nombre": "Mesa de Centro",
  "descripcion": "Mesa de centro moderna...",
  "precio": 15900,
  "precioAnterior": 18900,
  "categoria": "Sala",
  "subcategoria": "Mesas",
  "marca": "ModernHome",
  "material": "Vidrio y Madera",
  "color": "Natural",
  "dimensiones": "110x60x45 cm",
  "peso": 18,
  "stock": 10,
  "imagenes": ["https://url-imagen-1.com", "https://url-imagen-2.com"],
  "destacado": false,
  "enOferta": true,
  "nuevo": true,
  "activo": true
}
```

#### 8. Actualizar un producto
```http
PUT /api/productos/:id
```

**Body (JSON):** Todos los campos son opcionales
```json
{
  "precio": 14900,
  "stock": 5,
  "enOferta": false
}
```

#### 9. Eliminar un producto
```http
DELETE /api/productos/:id
```

> ⚠️ Nota: Esto realiza un "soft delete" - el producto se marca como inactivo pero no se elimina de la base de datos.

## 🗂️ Estructura del Proyecto

```
BE-MueblesPro/
├── prisma/
│   ├── schema.prisma      # Esquema de base de datos
│   └── seed.ts            # Datos de ejemplo
├── src/
│   ├── controllers/
│   │   └── producto.controller.ts
│   ├── routes/
│   │   └── producto.routes.ts
│   ├── types/
│   │   └── producto.types.ts
│   └── index.ts           # Servidor Express
├── .env                   # Variables de entorno
├── .env.example          # Ejemplo de variables
├── .gitignore
├── package.json
├── tsconfig.json
└── README.md
```

## 🔧 Scripts Disponibles

```bash
# Desarrollo con hot-reload
npm run dev

# Build para producción
npm run build

# Iniciar en producción
npm start

# Generar cliente de Prisma
npm run prisma:generate

# Ejecutar migraciones
npm run prisma:migrate

# Abrir Prisma Studio (GUI para DB)
npm run prisma:studio

# Ejecutar seed
npm run prisma:seed
```

## 🎨 Modelo de Datos - Producto

```typescript
{
  id: string              // UUID
  nombre: string
  descripcion: string
  precio: number
  precioAnterior?: number // Para mostrar descuentos
  categoria: string       // Ej: "Sala", "Dormitorio"
  subcategoria?: string   // Ej: "Sofás", "Camas"
  marca?: string
  material?: string
  color?: string
  dimensiones?: string    // Ej: "200x90x80 cm"
  peso?: number
  stock: number
  imagenes: string[]      // Array de URLs
  destacado: boolean      // Para homepage
  enOferta: boolean       // Para sección ofertas
  nuevo: boolean          // Para sección nuevos
  activo: boolean         // Soft delete
  createdAt: DateTime
  updatedAt: DateTime
}
```

## 📝 Ejemplos de Uso en el Frontend

### Fetch con JavaScript/TypeScript

```typescript
// Obtener todos los productos
const response = await fetch('http://localhost:3000/api/productos');
const data = await response.json();
console.log(data.data); // Array de productos

// Obtener productos destacados
const featured = await fetch('http://localhost:3000/api/productos/destacados?limit=4');
const featuredData = await featured.json();

// Obtener productos por categoría
const salas = await fetch('http://localhost:3000/api/productos?categoria=Sala');
const salasData = await salas.json();

// Búsqueda
const busqueda = await fetch('http://localhost:3000/api/productos?busqueda=sofa');
const busquedaData = await busqueda.json();
```

### Axios

```typescript
import axios from 'axios';

const API_URL = 'http://localhost:3000/api/productos';

// Obtener productos
const productos = await axios.get(API_URL);

// Con filtros
const ofertas = await axios.get(`${API_URL}?enOferta=true`);

// Crear producto
const nuevoProducto = await axios.post(API_URL, {
  nombre: 'Mesa Nueva',
  descripcion: '...',
  precio: 19900,
  // ...
});
```

## 🛠️ Tecnologías Utilizadas

- **Node.js** - Runtime de JavaScript
- **TypeScript** - Tipado estático
- **Express** - Framework web
- **Prisma** - ORM para PostgreSQL
- **PostgreSQL** - Base de datos
- **Zod** - Validación de esquemas
- **CORS** - Habilitación de peticiones cross-origin
- **dotenv** - Gestión de variables de entorno

## 🚀 Despliegue

Para desplegar en producción, considera:

1. **Base de datos**: Usar un servicio como Railway, Supabase o Render para PostgreSQL
2. **Backend**: Desplegar en Render, Railway, o Vercel
3. **Variables de entorno**: Configurar en el servicio de hosting

## 📖 Prisma Studio

Para visualizar y editar los datos de forma visual:

```bash
npm run prisma:studio
```

Se abrirá en: http://localhost:5555

## 🤝 Integración con Frontend

1. Asegúrate de que el backend esté corriendo en `http://localhost:3000`
2. En tu frontend React, configura la URL base de la API
3. El CORS ya está configurado para aceptar peticiones desde `http://localhost:5173`

Si tu frontend corre en otro puerto, actualiza `FRONTEND_URL` en el archivo `.env`.

## 📞 Soporte

Para cualquier duda o problema, revisa:
- Los logs del servidor
- Prisma Studio para ver los datos
- La documentación de Prisma: https://www.prisma.io/docs

## 📄 Licencia

ISC

---

¡Hecho con ❤️ para MueblesPro!


GET  /api/productos              - Todos los productos (con filtros)
GET  /api/productos/:id          - Un producto específico
GET  /api/productos/destacados   - Productos destacados
GET  /api/productos/ofertas      - Productos en oferta
GET  /api/productos/nuevos       - Productos nuevos
GET  /api/productos/categorias   - Lista de categorías
POST /api/productos              - Crear producto
PUT  /api/productos/:id          - Actualizar producto
DELETE /api/productos/:id        - Eliminar producto (soft delete)