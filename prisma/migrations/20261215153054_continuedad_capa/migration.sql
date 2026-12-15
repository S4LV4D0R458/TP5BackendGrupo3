/*
  Warnings:

  - You are about to alter the column `fechaEntrega` on the `pedidos` table. The data in that column could be lost. The data in that column will be cast from `DateTime(0)` to `DateTime`.
  - A unique constraint covering the columns `[usuarioId]` on the table `clientes` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[usuarioId]` on the table `empleados` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[usuarioId]` on the table `proveedores` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `usuarioId` to the `clientes` table without a default value. This is not possible if the table is not empty.
  - Added the required column `usuarioId` to the `empleados` table without a default value. This is not possible if the table is not empty.
  - Added the required column `usuarioId` to the `proveedores` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `categorias` ALTER COLUMN `updated_at` DROP DEFAULT;

-- AlterTable
ALTER TABLE `clientes` ADD COLUMN `usuarioId` INTEGER NOT NULL;

-- AlterTable
ALTER TABLE `empleados` ADD COLUMN `usuarioId` INTEGER NOT NULL;

-- AlterTable
ALTER TABLE `pedidos` MODIFY `fechaEntrega` DATETIME NOT NULL;

-- AlterTable
ALTER TABLE `proveedores` ADD COLUMN `usuarioId` INTEGER NOT NULL;

-- CreateTable
CREATE TABLE `EmpleadoCompaniaEnvio` (
    `id` INTEGER NOT NULL AUTO_INCREMENT,
    `nombre` VARCHAR(191) NOT NULL,
    `apellido` VARCHAR(191) NOT NULL,
    `usuarioId` INTEGER NOT NULL,
    `companiaEnvioId` INTEGER NOT NULL,

    UNIQUE INDEX `EmpleadoCompaniaEnvio_usuarioId_key`(`usuarioId`),
    PRIMARY KEY (`id`)
) DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;

-- CreateIndex
CREATE UNIQUE INDEX `clientes_usuarioId_key` ON `clientes`(`usuarioId`);

-- CreateIndex
CREATE UNIQUE INDEX `empleados_usuarioId_key` ON `empleados`(`usuarioId`);

-- CreateIndex
CREATE UNIQUE INDEX `proveedores_usuarioId_key` ON `proveedores`(`usuarioId`);

-- AddForeignKey
ALTER TABLE `proveedores` ADD CONSTRAINT `proveedores_usuarioId_fkey` FOREIGN KEY (`usuarioId`) REFERENCES `Usuario`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `clientes` ADD CONSTRAINT `clientes_usuarioId_fkey` FOREIGN KEY (`usuarioId`) REFERENCES `Usuario`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `empleados` ADD CONSTRAINT `empleados_usuarioId_fkey` FOREIGN KEY (`usuarioId`) REFERENCES `Usuario`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `EmpleadoCompaniaEnvio` ADD CONSTRAINT `EmpleadoCompaniaEnvio_usuarioId_fkey` FOREIGN KEY (`usuarioId`) REFERENCES `Usuario`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE `EmpleadoCompaniaEnvio` ADD CONSTRAINT `EmpleadoCompaniaEnvio_companiaEnvioId_fkey` FOREIGN KEY (`companiaEnvioId`) REFERENCES `companias_envio`(`id`) ON DELETE RESTRICT ON UPDATE CASCADE;
