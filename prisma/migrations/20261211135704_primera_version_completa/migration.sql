/*
  Warnings:

  - You are about to alter the column `descuento` on the `detalle_pedido` table. The data in that column could be lost. The data in that column will be cast from `Decimal(4,2)` to `Decimal(5,4)`.
  - A unique constraint covering the columns `[cuilCuit]` on the table `clientes` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[direccion]` on the table `clientes` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[DNI]` on the table `clientes` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[DNI]` on the table `empleados` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[codigo]` on the table `productos` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[cuit]` on the table `proveedores` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `imagen` to the `categorias` table without a default value. This is not possible if the table is not empty.
  - Added the required column `DNI` to the `clientes` table without a default value. This is not possible if the table is not empty.
  - Added the required column `codigo_postal` to the `clientes` table without a default value. This is not possible if the table is not empty.
  - Added the required column `cuilCuit` to the `clientes` table without a default value. This is not possible if the table is not empty.
  - Added the required column `pais` to the `clientes` table without a default value. This is not possible if the table is not empty.
  - Added the required column `provincia` to the `clientes` table without a default value. This is not possible if the table is not empty.
  - Added the required column `ciudad` to the `companias_envio` table without a default value. This is not possible if the table is not empty.
  - Added the required column `codigo_postal` to the `companias_envio` table without a default value. This is not possible if the table is not empty.
  - Added the required column `direccion` to the `companias_envio` table without a default value. This is not possible if the table is not empty.
  - Added the required column `imagen` to the `companias_envio` table without a default value. This is not possible if the table is not empty.
  - Added the required column `razon_social` to the `companias_envio` table without a default value. This is not possible if the table is not empty.
  - Added the required column `DNI` to the `empleados` table without a default value. This is not possible if the table is not empty.
  - Added the required column `cuil` to the `empleados` table without a default value. This is not possible if the table is not empty.
  - Added the required column `direccion` to the `empleados` table without a default value. This is not possible if the table is not empty.
  - Added the required column `edad_empleado` to the `empleados` table without a default value. This is not possible if the table is not empty.
  - Added the required column `provincia` to the `empleados` table without a default value. This is not possible if the table is not empty.
  - Added the required column `direccion_de_entrega` to the `pedidos` table without a default value. This is not possible if the table is not empty.
  - Added the required column `fechaEntrega` to the `pedidos` table without a default value. This is not possible if the table is not empty.
  - Added the required column `total` to the `pedidos` table without a default value. This is not possible if the table is not empty.
  - Added the required column `Impuestos` to the `productos` table without a default value. This is not possible if the table is not empty.
  - Added the required column `Unidad_Medida` to the `productos` table without a default value. This is not possible if the table is not empty.
  - Added the required column `codigo` to the `productos` table without a default value. This is not possible if the table is not empty.
  - Added the required column `marca_id` to the `productos` table without a default value. This is not possible if the table is not empty.
  - Added the required column `codigo_postal` to the `proveedores` table without a default value. This is not possible if the table is not empty.
  - Added the required column `cuit` to the `proveedores` table without a default value. This is not possible if the table is not empty.
  - Added the required column `dias_entrega` to the `proveedores` table without a default value. This is not possible if the table is not empty.
  - Added the required column `pais` to the `proveedores` table without a default value. This is not possible if the table is not empty.
  - Added the required column `plazo_entrega` to the `proveedores` table without a default value. This is not possible if the table is not empty.
  - Added the required column `provincia` to the `proveedores` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `categorias` ADD COLUMN `categoriaPadreId` INTEGER NULL,
    ADD COLUMN `imagen` VARCHAR(200) NOT NULL,
    ALTER COLUMN `updated_at` DROP DEFAULT;

-- AlterTable
ALTER TABLE `clientes` ADD COLUMN `DNI` VARCHAR(15) NOT NULL,
    ADD COLUMN `activo` BOOLEAN NOT NULL DEFAULT true,
    ADD COLUMN `codigo_postal` VARCHAR(10) NOT NULL,
    ADD COLUMN `cuilCuit` VARCHAR(13) NOT NULL,
    ADD COLUMN `deleted_at` DATETIME(3) NULL,
    ADD COLUMN `limite_credito` DECIMAL(12, 2) NOT NULL DEFAULT 0,
    ADD COLUMN `pais` VARCHAR(100) NOT NULL,
    ADD COLUMN `provincia` VARCHAR(100) NOT NULL,
    ADD COLUMN `razonSocial` VARCHAR(200) NULL,
    ADD COLUMN `saldo_cuenta_corriente` DECIMAL(12, 2) NOT NULL DEFAULT 0,
    MODIFY `apellido` VARCHAR(100) NULL,
    MODIFY `empresa` VARCHAR(100) NULL;

-- AlterTable
ALTER TABLE `companias_envio` ADD COLUMN `ciudad` VARCHAR(80) NOT NULL,
    ADD COLUMN `codigo_postal` VARCHAR(10) NOT NULL,
    ADD COLUMN `direccion` VARCHAR(150) NOT NULL,
    ADD COLUMN `imagen` VARCHAR(200) NOT NULL,
    ADD COLUMN `razon_social` VARCHAR(100) NOT NULL;

-- AlterTable
ALTER TABLE `detalle_pedido` ADD COLUMN `importe_iva` DECIMAL(12, 2) NOT NULL DEFAULT 0.00,
    ADD COLUMN `porcentaje_iva` DECIMAL(5, 2) NOT NULL DEFAULT 0.00,
    ADD COLUMN `subtotal` DECIMAL(12, 2) NOT NULL DEFAULT 0.00,
    ADD COLUMN `total_linea` DECIMAL(12, 2) NOT NULL DEFAULT 0.00,
    MODIFY `descuento` DECIMAL(5, 4) NOT NULL DEFAULT 0.00;

-- AlterTable
ALTER TABLE `empleados` ADD COLUMN `DNI` VARCHAR(15) NOT NULL,
    ADD COLUMN `activo` BOOLEAN NOT NULL DEFAULT true,
    ADD COLUMN `cuil` VARCHAR(20) NOT NULL,
    ADD COLUMN `deleted_at` DATETIME(3) NULL,
    ADD COLUMN `direccion` VARCHAR(100) NOT NULL,
    ADD COLUMN `edad_empleado` INTEGER NOT NULL,
    ADD COLUMN `provincia` VARCHAR(50) NOT NULL,
    ADD COLUMN `salario` DECIMAL(12, 2) NOT NULL DEFAULT 0;

-- AlterTable
ALTER TABLE `pedidos` ADD COLUMN `direccion_de_entrega` VARCHAR(191) NOT NULL,
    ADD COLUMN `fechaEntrega` DATETIME NOT NULL,
    ADD COLUMN `observaciones` VARCHAR(500) NULL,
    ADD COLUMN `total` DECIMAL(10, 2) NOT NULL,
    MODIFY `estado` ENUM('pendiente', 'enviado', 'entregado', 'cancelado', 'reembolsado') NOT NULL DEFAULT 'pendiente';

-- AlterTable
ALTER TABLE `productos` ADD COLUMN `Impuestos` INTEGER NOT NULL,
    ADD COLUMN `Unidad_Medida` INTEGER NOT NULL,
    ADD COLUMN `codigo` VARCHAR(50) NOT NULL,
    ADD COLUMN `imagen` VARCHAR(200) NULL,
    ADD COLUMN `marca_id` INTEGER NOT NULL,
    ADD COLUMN `peso` DECIMAL(10, 3) NULL,
    ADD COLUMN `stock_minimo` INTEGER NOT NULL DEFAULT 0,
    MODIFY `descripcion` VARCHAR(200) NULL;

-- AlterTable
ALTER TABLE `proveedores` ADD COLUMN `codigo_postal` VARCHAR(10) NOT NULL,
    ADD COLUMN `condicion_fiscal` VARCHAR(50) NOT NULL DEFAULT 'Consumidor Final',
    ADD COLUMN `cuit` VARCHAR(13) NOT NULL,
    ADD COLUMN `deleted_at` DATETIME(3) NULL,
    ADD COLUMN `dias_entrega` INTEGER NOT NULL,
    ADD COLUMN `notas` VARCHAR(200) NULL,
    ADD COLUMN `pais` VARCHAR(80) NOT NULL,
    ADD COLUMN `plazo_entrega` INTEGER NOT NULL,
    ADD COLUMN `provincia` VARCHAR(80) NOT NULL;

-- CreateTable
CREATE TABLE `sucursales` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `nombre` VARCHAR(100) NOT NULL,
    `direccion` VARCHAR(150) NOT NULL,
    `ciudad` VARCHAR(80) NOT NULL,
    `telefono` VARCHAR(30) NOT NULL,
    `provincia` VARCHAR(80) NOT NULL,
    `pais` VARCHAR(80) NOT NULL,
    `email` VARCHAR(100) NOT NULL,
    `codigo_postal` VARCHAR(10) NOT NULL,
    `responsable` VARCHAR(100) NOT NULL,
    `activo` BOOLEAN NOT NULL DEFAULT true,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `deleted_at` DATETIME(3) NULL,

    INDEX `sucursales_deleted_at_idx`(`deleted_at`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `envios` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `pedido_id` INTEGER NOT NULL,
    `fecha_envio` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `estado` ENUM('pendiente', 'enviado', 'entregado', 'cancelado', 'reembolsado') NOT NULL DEFAULT 'pendiente',
    `compania_envio_id` INTEGER NOT NULL,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    INDEX `envios_pedido_id_fkey`(`pedido_id`),
    INDEX `envios_compania_envio_id_fkey`(`compania_envio_id`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `marcas` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `nombre` VARCHAR(100) NOT NULL,
    `imagen` VARCHAR(200) NOT NULL,
    `descripcion` VARCHAR(200) NOT NULL,
    `created_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updated_at` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `movimientoSucursal` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `productoId` INTEGER NOT NULL,
    `sucursalId` INTEGER NOT NULL,
    `pedidoId` INTEGER NULL,
    `tipo` ENUM('ENTRADA', 'SALIDA') NOT NULL DEFAULT 'ENTRADA',
    `cantidad` INTEGER NOT NULL DEFAULT 0,
    `motivo` VARCHAR(200) NULL,
    `total` INTEGER NOT NULL,
    `estado` ENUM('EN_DESPACHO', 'SALIENDO_DESPACHO') NOT NULL DEFAULT 'EN_DESPACHO',
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    INDEX `movimientoSucursal_productoId_idx`(`productoId`),
    INDEX `movimientoSucursal_sucursalId_idx`(`sucursalId`),
    INDEX `movimientoSucursal_pedidoId_idx`(`pedidoId`),
    INDEX `movimientoSucursal_estado_idx`(`estado`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Inventario` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `sucursalId` INTEGER NOT NULL,
    `fecha` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `estado` ENUM('pendiente', 'enviado', 'entregado', 'cancelado', 'reembolsado') NOT NULL,
    `observacion` VARCHAR(200) NULL,

    INDEX `Inventario_sucursalId_idx`(`sucursalId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Lote` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `productoId` INTEGER NOT NULL,
    `numeroLote` VARCHAR(50) NOT NULL,
    `fechaFabricado` DATE NOT NULL,
    `fechaVencimiento` DATE NOT NULL,
    `cantidad` INTEGER NOT NULL,

    INDEX `Lote_productoId_idx`(`productoId`),
    INDEX `Lote_fechaVencimiento_idx`(`fechaVencimiento`),
    UNIQUE INDEX `Lote_productoId_numeroLote_key`(`productoId`, `numeroLote`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Venta` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `numVenta` VARCHAR(150) NOT NULL,
    `clienteId` INTEGER NOT NULL,
    `empleadoId` INTEGER NOT NULL,
    `fecha` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `subtotal` DECIMAL(12, 2) NOT NULL,
    `descuento` DECIMAL(12, 2) NOT NULL DEFAULT 0,
    `impuestos` DECIMAL(12, 2) NOT NULL DEFAULT 0,
    `total` DECIMAL(12, 2) NOT NULL,
    `estado` ENUM('pendiente', 'pagada', 'anulada', 'reembolsada') NOT NULL DEFAULT 'pendiente',
    `tipo_comprobante` VARCHAR(30) NOT NULL DEFAULT 'Factura',
    `eliminado` BOOLEAN NOT NULL DEFAULT false,
    `deletedAt` DATETIME(3) NULL,

    UNIQUE INDEX `Venta_numVenta_key`(`numVenta`),
    INDEX `Venta_clienteId_idx`(`clienteId`),
    INDEX `Venta_empleadoId_idx`(`empleadoId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Factura` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `tipo_comprobante` VARCHAR(30) NOT NULL,
    `Punto_de_venta` INTEGER NOT NULL,
    `numero_comprobante` VARCHAR(50) NOT NULL,
    `Fecha_emision` DATETIME(3) NOT NULL,
    `CAE` VARCHAR(14) NOT NULL,
    `Vencimiento_CAE` DATETIME(3) NOT NULL,
    `ventaId` INTEGER NOT NULL,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `Factura_numero_comprobante_key`(`numero_comprobante`),
    UNIQUE INDEX `Factura_CAE_key`(`CAE`),
    UNIQUE INDEX `Factura_ventaId_key`(`ventaId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Reembolso` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `ventaId` INTEGER NOT NULL,
    `clienteId` INTEGER NOT NULL,
    `motivo` VARCHAR(200) NOT NULL,
    `estado` ENUM('pendiente', 'enviado', 'entregado', 'cancelado', 'reembolsado') NOT NULL DEFAULT 'pendiente',
    `fecha` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),

    INDEX `Reembolso_ventaId_idx`(`ventaId`),
    INDEX `Reembolso_clienteId_idx`(`clienteId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Stock` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `productoId` INTEGER NOT NULL,
    `sucursalId` INTEGER NOT NULL,
    `cantidad` INTEGER NOT NULL DEFAULT 0,
    `stockReservado` INTEGER NOT NULL DEFAULT 0,

    INDEX `Stock_sucursalId_idx`(`sucursalId`),
    UNIQUE INDEX `Stock_productoId_sucursalId_key`(`productoId`, `sucursalId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Unidad_Medida` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `nombre` VARCHAR(191) NOT NULL,
    `abreviatura` VARCHAR(191) NOT NULL,
    `descripcion` VARCHAR(191) NULL,
    `activo` BOOLEAN NOT NULL DEFAULT true,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `Unidad_Medida_nombre_key`(`nombre`),
    UNIQUE INDEX `Unidad_Medida_abreviatura_key`(`abreviatura`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateTable
CREATE TABLE `Impuesto` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `nombre` VARCHAR(100) NOT NULL,
    `codigo` VARCHAR(30) NOT NULL,
    `porcentaje` DECIMAL(5, 2) NOT NULL,
    `descripción` VARCHAR(191) NULL,
    `activo` BOOLEAN NOT NULL DEFAULT true,
    `createdAt` DATETIME(3) NOT NULL DEFAULT CURRENT_TIMESTAMP(3),
    `updatedAt` DATETIME(3) NOT NULL,

    UNIQUE INDEX `Impuesto_codigo_key`(`codigo`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateIndex
CREATE INDEX `categorias_categoriaPadreId_idx` ON `categorias`(`categoriaPadreId`);

-- CreateIndex
CREATE UNIQUE INDEX `clientes_cuilCuit_key` ON `clientes`(`cuilCuit`);

-- CreateIndex
CREATE UNIQUE INDEX `clientes_direccion_key` ON `clientes`(`direccion`);

-- CreateIndex
CREATE UNIQUE INDEX `clientes_DNI_key` ON `clientes`(`DNI`);

-- CreateIndex
CREATE INDEX `clientes_deleted_at_idx` ON `clientes`(`deleted_at`);

-- CreateIndex
CREATE UNIQUE INDEX `empleados_DNI_key` ON `empleados`(`DNI`);

-- CreateIndex
CREATE INDEX `empleados_deleted_at_idx` ON `empleados`(`deleted_at`);

-- CreateIndex
CREATE UNIQUE INDEX `productos_codigo_key` ON `productos`(`codigo`);

-- CreateIndex
CREATE INDEX `productos_Unidad_Medida_idx` ON `productos`(`Unidad_Medida`);

-- CreateIndex
CREATE INDEX `productos_Impuestos_idx` ON `productos`(`Impuestos`);

-- CreateIndex
CREATE UNIQUE INDEX `proveedores_cuit_key` ON `proveedores`(`cuit`);

-- CreateIndex
CREATE INDEX `proveedores_deleted_at_idx` ON `proveedores`(`deleted_at`);

-- AddForeignKey
ALTER TABLE `categorias` ADD CONSTRAINT `categorias_categoriaPadreId_fkey` FOREIGN KEY (`categoriaPadreId`) REFERENCES `categorias`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `productos` ADD CONSTRAINT `productos_Unidad_Medida_fkey` FOREIGN KEY (`Unidad_Medida`) REFERENCES `Unidad_Medida`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `productos` ADD CONSTRAINT `productos_Impuestos_fkey` FOREIGN KEY (`Impuestos`) REFERENCES `Impuesto`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `productos` ADD CONSTRAINT `productos_marca_id_fkey` FOREIGN KEY (`marca_id`) REFERENCES `marcas`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `envios` ADD CONSTRAINT `envios_pedido_id_fkey` FOREIGN KEY (`pedido_id`) REFERENCES `pedidos`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `envios` ADD CONSTRAINT `envios_compania_envio_id_fkey` FOREIGN KEY (`compania_envio_id`) REFERENCES `companias_envio`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `movimientoSucursal` ADD CONSTRAINT `movimientoSucursal_productoId_fkey` FOREIGN KEY (`productoId`) REFERENCES `productos`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `movimientoSucursal` ADD CONSTRAINT `movimientoSucursal_sucursalId_fkey` FOREIGN KEY (`sucursalId`) REFERENCES `sucursales`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `movimientoSucursal` ADD CONSTRAINT `movimientoSucursal_pedidoId_fkey` FOREIGN KEY (`pedidoId`) REFERENCES `pedidos`(`id`) ON DELETE SET NULL ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Inventario` ADD CONSTRAINT `Inventario_sucursalId_fkey` FOREIGN KEY (`sucursalId`) REFERENCES `sucursales`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Lote` ADD CONSTRAINT `Lote_productoId_fkey` FOREIGN KEY (`productoId`) REFERENCES `productos`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Venta` ADD CONSTRAINT `Venta_clienteId_fkey` FOREIGN KEY (`clienteId`) REFERENCES `clientes`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Venta` ADD CONSTRAINT `Venta_empleadoId_fkey` FOREIGN KEY (`empleadoId`) REFERENCES `empleados`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Factura` ADD CONSTRAINT `Factura_ventaId_fkey` FOREIGN KEY (`ventaId`) REFERENCES `Venta`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Reembolso` ADD CONSTRAINT `Reembolso_ventaId_fkey` FOREIGN KEY (`ventaId`) REFERENCES `Venta`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Reembolso` ADD CONSTRAINT `Reembolso_clienteId_fkey` FOREIGN KEY (`clienteId`) REFERENCES `clientes`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Stock` ADD CONSTRAINT `Stock_productoId_fkey` FOREIGN KEY (`productoId`) REFERENCES `productos`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `Stock` ADD CONSTRAINT `Stock_sucursalId_fkey` FOREIGN KEY (`sucursalId`) REFERENCES `sucursales`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
