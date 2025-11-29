-- CreateTable
CREATE TABLE "Producto" (
    "id" TEXT NOT NULL,
    "nombre" TEXT NOT NULL,
    "descripcion" TEXT NOT NULL,
    "precio" DOUBLE PRECISION NOT NULL,
    "precioAnterior" DOUBLE PRECISION,
    "categoria" TEXT NOT NULL,
    "subcategoria" TEXT,
    "marca" TEXT,
    "material" TEXT,
    "color" TEXT,
    "dimensiones" TEXT,
    "peso" DOUBLE PRECISION,
    "stock" INTEGER NOT NULL DEFAULT 0,
    "imagenes" TEXT[],
    "destacado" BOOLEAN NOT NULL DEFAULT false,
    "enOferta" BOOLEAN NOT NULL DEFAULT false,
    "nuevo" BOOLEAN NOT NULL DEFAULT false,
    "activo" BOOLEAN NOT NULL DEFAULT true,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "updatedAt" TIMESTAMP(3) NOT NULL,

    CONSTRAINT "Producto_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE INDEX "Producto_categoria_idx" ON "Producto"("categoria");

-- CreateIndex
CREATE INDEX "Producto_enOferta_idx" ON "Producto"("enOferta");

-- CreateIndex
CREATE INDEX "Producto_destacado_idx" ON "Producto"("destacado");

-- CreateIndex
CREATE INDEX "Producto_nuevo_idx" ON "Producto"("nuevo");
