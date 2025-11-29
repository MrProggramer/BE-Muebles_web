import { PrismaClient } from '@prisma/client';
import dotenv from 'dotenv';

// Cargar variables de entorno
dotenv.config();

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Iniciando seed de la base de datos...');

  // Limpiar datos existentes
  await prisma.producto.deleteMany();
  await prisma.categoria.deleteMany();

  // Crear categorías
  const categorias = await prisma.categoria.createMany({
    data: [
      {
        nombre: 'Sala',
        descripcion: 'Muebles para sala de estar',
        icono: 'sofa',
      },
      {
        nombre: 'Dormitorio',
        descripcion: 'Muebles para dormitorio',
        icono: 'bed',
      },
      {
        nombre: 'Comedor',
        descripcion: 'Muebles para comedor',
        icono: 'table',
      },
      {
        nombre: 'Oficina',
        descripcion: 'Muebles para oficina y estudio',
        icono: 'desk',
      },
      {
        nombre: 'Decoración',
        descripcion: 'Elementos decorativos',
        icono: 'lamp',
      },
      {
        nombre: 'Exterior',
        descripcion: 'Muebles para jardín y terraza',
        icono: 'tree',
      },
    ],
  });

  console.log(`✅ Se crearon ${categorias.count} categorías`);

  // Crear productos de ejemplo para una mueblería
  const productos = await prisma.producto.createMany({
    data: [
      {
        nombre: 'Sofá Moderno 3 Cuerpos',
        descripcion: 'Sofá de 3 cuerpos con diseño moderno y elegante. Tapizado en tela de alta calidad, estructura de madera resistente. Perfecto para salas de estar amplias.',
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
        imagenes: [
          'https://images.unsplash.com/photo-1555041469-a586c61ea9bc',
          'https://images.unsplash.com/photo-1540574163026-643ea20ade25'
        ],
        destacado: true,
        enOferta: true,
        nuevo: false,
        activo: true,
      },
      {
        nombre: 'Cama Queen Size con Respaldo',
        descripcion: 'Cama matrimonial queen size con elegante respaldo capitoné. Incluye sommier de 2 plazas con refuerzo central. Ideal para dormitorios principales.',
        precio: 68500,
        categoria: 'Dormitorio',
        subcategoria: 'Camas',
        marca: 'DreamRest',
        material: 'Madera y Chenille',
        color: 'Beige',
        dimensiones: '160x200 cm',
        peso: 85,
        stock: 5,
        imagenes: [
          'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85',
          'https://images.unsplash.com/photo-1556020685-ae41abfc9365'
        ],
        destacado: true,
        enOferta: false,
        nuevo: true,
        activo: true,
      },
      {
        nombre: 'Mesa de Comedor Extensible',
        descripcion: 'Mesa de comedor extensible de 6 a 8 personas. Fabricada en madera maciza de roble. Sistema de extensión fácil y seguro. Incluye protector de vidrio.',
        precio: 38900,
        precioAnterior: 45900,
        categoria: 'Comedor',
        subcategoria: 'Mesas',
        marca: 'WoodCraft',
        material: 'Roble Macizo',
        color: 'Natural',
        dimensiones: '160-200x90x75 cm',
        peso: 55,
        stock: 12,
        imagenes: [
          'https://images.unsplash.com/photo-1617806118233-18e1de247200',
          'https://images.unsplash.com/photo-1595428774223-ef52624120d2'
        ],
        destacado: false,
        enOferta: true,
        nuevo: false,
        activo: true,
      },
      {
        nombre: 'Escritorio Home Office con Cajones',
        descripcion: 'Escritorio moderno ideal para home office. Cuenta con 3 cajones con rieles metálicos, porta CPU y pasacables. Diseño minimalista y funcional.',
        precio: 24900,
        categoria: 'Oficina',
        subcategoria: 'Escritorios',
        marca: 'OfficeMax',
        material: 'MDF y Metal',
        color: 'Blanco y Negro',
        dimensiones: '140x60x75 cm',
        peso: 32,
        stock: 15,
        imagenes: [
          'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd',
          'https://images.unsplash.com/photo-1595428773446-a2c4c2e59ec5'
        ],
        destacado: true,
        enOferta: false,
        nuevo: true,
        activo: true,
      },
      {
        nombre: 'Rack para TV 55 pulgadas',
        descripcion: 'Rack moderno para TV hasta 55 pulgadas. Incluye 2 puertas con estantes internos y 2 nichos abiertos. Patas de madera maciza.',
        precio: 18900,
        categoria: 'Sala',
        subcategoria: 'Racks',
        marca: 'ModernHome',
        material: 'Melamina y Madera',
        color: 'Wengue',
        dimensiones: '150x40x50 cm',
        peso: 28,
        stock: 20,
        imagenes: [
          'https://images.unsplash.com/photo-1581539250439-c96689b516dd',
          'https://images.unsplash.com/photo-1556228720-195a672e8a03'
        ],
        destacado: false,
        enOferta: false,
        nuevo: false,
        activo: true,
      },
      {
        nombre: 'Silla de Comedor Tapizada (Set x4)',
        descripcion: 'Set de 4 sillas de comedor tapizadas en ecocuero. Patas de madera maciza de haya. Diseño ergonómico y confortable. Fácil limpieza.',
        precio: 32900,
        precioAnterior: 38900,
        categoria: 'Comedor',
        subcategoria: 'Sillas',
        marca: 'Seating Co',
        material: 'Ecocuero y Madera',
        color: 'Negro',
        dimensiones: '45x50x95 cm c/u',
        peso: 24,
        stock: 10,
        imagenes: [
          'https://images.unsplash.com/photo-1580480055273-228ff5388ef8',
          'https://images.unsplash.com/photo-1503602642458-232111445657'
        ],
        destacado: false,
        enOferta: true,
        nuevo: false,
        activo: true,
      },
      {
        nombre: 'Ropero 3 Puertas con Espejos',
        descripcion: 'Ropero espacioso de 3 puertas corredizas. 2 puertas con espejos. Interior con barral colgador, estantes y cajones. Excelente capacidad de almacenamiento.',
        precio: 85900,
        categoria: 'Dormitorio',
        subcategoria: 'Roperos',
        marca: 'StorageMax',
        material: 'Melamina',
        color: 'Blanco',
        dimensiones: '240x60x220 cm',
        peso: 120,
        stock: 6,
        imagenes: [
          'https://images.unsplash.com/photo-1595428774223-ef52624120d2',
          'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0'
        ],
        destacado: true,
        enOferta: false,
        nuevo: true,
        activo: true,
      },
      {
        nombre: 'Mesa de Centro con Vidrio',
        descripcion: 'Mesa de centro moderna con tapa de vidrio templado. Base de madera maciza. Incluye estante inferior para revistas o decoración.',
        precio: 14900,
        categoria: 'Sala',
        subcategoria: 'Mesas',
        marca: 'ModernHome',
        material: 'Vidrio y Madera',
        color: 'Natural',
        dimensiones: '110x60x45 cm',
        peso: 18,
        stock: 18,
        imagenes: [
          'https://images.unsplash.com/photo-1551298370-9d3d53740c72',
          'https://images.unsplash.com/photo-1558618666-fcd25c85cd64'
        ],
        destacado: false,
        enOferta: false,
        nuevo: false,
        activo: true,
      },
      {
        nombre: 'Biblioteca Modular 5 Estantes',
        descripcion: 'Biblioteca modular de 5 estantes. Diseño vertical ideal para espacios reducidos. Capacidad de carga de 20kg por estante. Fácil armado.',
        precio: 19900,
        precioAnterior: 24900,
        categoria: 'Oficina',
        subcategoria: 'Bibliotecas',
        marca: 'BookShelf Pro',
        material: 'MDF',
        color: 'Nogal',
        dimensiones: '80x30x180 cm',
        peso: 22,
        stock: 14,
        imagenes: [
          'https://images.unsplash.com/photo-1594620302200-9a762244a156',
          'https://images.unsplash.com/photo-1581428982868-e410dd047a90'
        ],
        destacado: false,
        enOferta: true,
        nuevo: false,
        activo: true,
      },
      {
        nombre: 'Sillón Relax Reclinable',
        descripcion: 'Sillón individual reclinable con reposapiés extensible. Tapizado en tela suave y resistente. Mecanismo de reclinación silencioso. Ideal para relajación.',
        precio: 34900,
        categoria: 'Sala',
        subcategoria: 'Sillones',
        marca: 'ConfortPlus',
        material: 'Tela y Metal',
        color: 'Marrón',
        dimensiones: '90x95x105 cm',
        peso: 38,
        stock: 9,
        imagenes: [
          'https://images.unsplash.com/photo-1586023492125-27b2c045efd7',
          'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c'
        ],
        destacado: true,
        enOferta: false,
        nuevo: true,
        activo: true,
      },
      // Productos adicionales
      {
        nombre: 'Cómoda 6 Cajones',
        descripcion: 'Cómoda espaciosa de 6 cajones con rieles telescópicos. Perfecta para dormitorios. Acabado en melamina de alta resistencia.',
        precio: 42900,
        categoria: 'Dormitorio',
        subcategoria: 'Cómodas',
        marca: 'StorageMax',
        material: 'Melamina',
        color: 'Roble',
        dimensiones: '120x45x85 cm',
        peso: 42,
        stock: 7,
        imagenes: [
          'https://images.unsplash.com/photo-1595428774223-ef52624120d2'
        ],
        destacado: false,
        enOferta: false,
        nuevo: true,
        activo: true,
      },
      {
        nombre: 'Juego de Living 3+2+1',
        descripcion: 'Juego completo de living: sofá 3 cuerpos, sofá 2 cuerpos y sillón individual. Tapizado en chenille premium.',
        precio: 129900,
        precioAnterior: 149900,
        categoria: 'Sala',
        subcategoria: 'Sofás',
        marca: 'ConfortPlus',
        material: 'Chenille y Madera',
        color: 'Beige',
        dimensiones: 'Variadas',
        peso: 150,
        stock: 3,
        imagenes: [
          'https://images.unsplash.com/photo-1555041469-a586c61ea9bc'
        ],
        destacado: true,
        enOferta: true,
        nuevo: false,
        activo: true,
      },
      {
        nombre: 'Mesa Ratona Redonda',
        descripcion: 'Mesa ratona redonda moderna con tapa de mármol sintético. Base de metal negro. Ideal para espacios pequeños.',
        precio: 22900,
        categoria: 'Sala',
        subcategoria: 'Mesas',
        marca: 'ModernHome',
        material: 'Mármol sintético y Metal',
        color: 'Blanco y Negro',
        dimensiones: '80x80x42 cm',
        peso: 25,
        stock: 12,
        imagenes: [
          'https://images.unsplash.com/photo-1551298370-9d3d53740c72'
        ],
        destacado: false,
        enOferta: false,
        nuevo: true,
        activo: true,
      },
      {
        nombre: 'Buffet Moderno 4 Puertas',
        descripcion: 'Buffet amplio de 4 puertas con estantes internos regulables. Patas de madera maciza. Perfecto para comedores grandes.',
        precio: 67900,
        precioAnterior: 79900,
        categoria: 'Comedor',
        subcategoria: 'Buffets',
        marca: 'WoodCraft',
        material: 'MDF y Madera',
        color: 'Nogal',
        dimensiones: '180x45x90 cm',
        peso: 65,
        stock: 5,
        imagenes: [
          'https://images.unsplash.com/photo-1617806118233-18e1de247200'
        ],
        destacado: false,
        enOferta: true,
        nuevo: false,
        activo: true,
      },
      {
        nombre: 'Silla Ejecutiva Ergonómica',
        descripcion: 'Silla de oficina ejecutiva con soporte lumbar, apoyabrazos regulables y mecanismo de reclinación. Tapizado en ecocuero.',
        precio: 38900,
        categoria: 'Oficina',
        subcategoria: 'Sillas',
        marca: 'OfficeMax',
        material: 'Ecocuero y Metal',
        color: 'Negro',
        dimensiones: '60x60x110 cm',
        peso: 18,
        stock: 22,
        imagenes: [
          'https://images.unsplash.com/photo-1580480055273-228ff5388ef8'
        ],
        destacado: false,
        enOferta: false,
        nuevo: false,
        activo: true,
      },
      {
        nombre: 'Mesa de Luz con Cajón',
        descripcion: 'Mesa de luz de 1 cajón y estante inferior. Diseño moderno minimalista. Incluye porta celular y USB.',
        precio: 16900,
        precioAnterior: 19900,
        categoria: 'Dormitorio',
        subcategoria: 'Mesas de Luz',
        marca: 'ModernHome',
        material: 'MDF',
        color: 'Blanco',
        dimensiones: '45x35x50 cm',
        peso: 8,
        stock: 18,
        imagenes: [
          'https://images.unsplash.com/photo-1556020685-ae41abfc9365'
        ],
        destacado: false,
        enOferta: true,
        nuevo: false,
        activo: true,
      },
      {
        nombre: 'Sofá Cama con Baúl',
        descripcion: 'Sofá cama de 2 cuerpos que se convierte en cama plaza y media. Incluye baúl inferior para almacenamiento.',
        precio: 54900,
        categoria: 'Sala',
        subcategoria: 'Sofás',
        marca: 'ConfortPlus',
        material: 'Tela y Metal',
        color: 'Gris Oscuro',
        dimensiones: '180x90x85 cm',
        peso: 55,
        stock: 6,
        imagenes: [
          'https://images.unsplash.com/photo-1540574163026-643ea20ade25'
        ],
        destacado: true,
        enOferta: false,
        nuevo: true,
        activo: true,
      },
      {
        nombre: 'Espejo de Pie con Marco',
        descripcion: 'Espejo de pie de cuerpo entero con marco de madera. Base con soporte ajustable. Ideal para dormitorios.',
        precio: 27900,
        categoria: 'Decoración',
        subcategoria: 'Espejos',
        marca: 'DecorHome',
        material: 'Madera y Vidrio',
        color: 'Natural',
        dimensiones: '45x170 cm',
        peso: 12,
        stock: 10,
        imagenes: [
          'https://images.unsplash.com/photo-1594620302200-9a762244a156'
        ],
        destacado: false,
        enOferta: false,
        nuevo: false,
        activo: true,
      },
      {
        nombre: 'Banco de Comedor Tapizado',
        descripcion: 'Banco tapizado para comedor, capacidad 3 personas. Patas de madera maciza. Tapizado en tela antimanchas.',
        precio: 29900,
        precioAnterior: 34900,
        categoria: 'Comedor',
        subcategoria: 'Bancos',
        marca: 'Seating Co',
        material: 'Tela y Madera',
        color: 'Gris',
        dimensiones: '140x40x45 cm',
        peso: 16,
        stock: 8,
        imagenes: [
          'https://images.unsplash.com/photo-1503602642458-232111445657'
        ],
        destacado: false,
        enOferta: true,
        nuevo: false,
        activo: true,
      },
      {
        nombre: 'Modular de TV Flotante',
        descripcion: 'Modular flotante para TV hasta 65 pulgadas. Se monta en la pared. Incluye espacio para consolas y cables ocultos.',
        precio: 44900,
        categoria: 'Sala',
        subcategoria: 'Racks',
        marca: 'ModernHome',
        material: 'MDF',
        color: 'Wengue',
        dimensiones: '180x30x40 cm',
        peso: 22,
        stock: 11,
        imagenes: [
          'https://images.unsplash.com/photo-1556228720-195a672e8a03'
        ],
        destacado: true,
        enOferta: false,
        nuevo: true,
        activo: true,
      },
      {
        nombre: 'Escritorio Esquinero',
        descripcion: 'Escritorio en L esquinero ideal para aprovechar espacios. Con cajones y estantes. Perfecto para gaming o estudio.',
        precio: 49900,
        categoria: 'Oficina',
        subcategoria: 'Escritorios',
        marca: 'OfficeMax',
        material: 'Melamina',
        color: 'Negro',
        dimensiones: '150x150x75 cm',
        peso: 45,
        stock: 7,
        imagenes: [
          'https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd'
        ],
        destacado: false,
        enOferta: false,
        nuevo: true,
        activo: true,
      },
      {
        nombre: 'Juego de Jardín 4 Piezas',
        descripcion: 'Juego de jardín completo: mesa + 2 sillones + sillón doble. Material resistente a intemperie. Almohadones incluidos.',
        precio: 89900,
        precioAnterior: 109900,
        categoria: 'Exterior',
        subcategoria: 'Juegos',
        marca: 'OutdoorMax',
        material: 'Ratán sintético',
        color: 'Marrón',
        dimensiones: 'Variadas',
        peso: 85,
        stock: 4,
        imagenes: [
          'https://images.unsplash.com/photo-1555041469-a586c61ea9bc'
        ],
        destacado: true,
        enOferta: true,
        nuevo: false,
        activo: true,
      },
      {
        nombre: 'Lámpara de Pie Moderna',
        descripcion: 'Lámpara de pie moderna con pantalla de tela. Base de metal negro. Luz cálida LED incluida. 3 niveles de intensidad.',
        precio: 18900,
        categoria: 'Decoración',
        subcategoria: 'Lámparas',
        marca: 'DecorHome',
        material: 'Metal y Tela',
        color: 'Negro y Blanco',
        dimensiones: '30x30x160 cm',
        peso: 5,
        stock: 15,
        imagenes: [
          'https://images.unsplash.com/photo-1594620302200-9a762244a156'
        ],
        destacado: false,
        enOferta: false,
        nuevo: false,
        activo: true,
      },
      {
        nombre: 'Cajonera Organizadora 5 Cajones',
        descripcion: 'Cajonera móvil con 5 cajones y ruedas. Ideal para oficina o taller. Cierre con llave en cajón superior.',
        precio: 34900,
        categoria: 'Oficina',
        subcategoria: 'Cajoneras',
        marca: 'StorageMax',
        material: 'Metal',
        color: 'Gris',
        dimensiones: '40x50x65 cm',
        peso: 28,
        stock: 13,
        imagenes: [
          'https://images.unsplash.com/photo-1595428773446-a2c4c2e59ec5'
        ],
        destacado: false,
        enOferta: false,
        nuevo: false,
        activo: true,
      },
      {
        nombre: 'Mesa de Comedor Rectangular Extensible',
        descripcion: 'Mesa rectangular extensible 8-10 personas. Sistema alemán de extensión. Incluye protector de vidrio templado.',
        precio: 72900,
        precioAnterior: 89900,
        categoria: 'Comedor',
        subcategoria: 'Mesas',
        marca: 'WoodCraft',
        material: 'Roble Macizo',
        color: 'Natural',
        dimensiones: '180-240x100x76 cm',
        peso: 75,
        stock: 5,
        imagenes: [
          'https://images.unsplash.com/photo-1617806118233-18e1de247200'
        ],
        destacado: true,
        enOferta: true,
        nuevo: false,
        activo: true,
      },
    ],
  });

  console.log(`✅ Se crearon ${productos.count} productos exitosamente`);
}

main()
  .catch((e) => {
    console.error('❌ Error en el seed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

