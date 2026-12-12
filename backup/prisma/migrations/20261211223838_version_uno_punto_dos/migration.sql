/*
  Warnings:

  - You are about to alter the column `fechaEntrega` on the `pedidos` table. The data in that column could be lost. The data in that column will be cast from `DateTime(0)` to `DateTime`.

*/
-- AlterTable
ALTER TABLE `categorias` ALTER COLUMN `updated_at` DROP DEFAULT;

-- AlterTable
ALTER TABLE `pedidos` MODIFY `fechaEntrega` DATETIME NOT NULL;
