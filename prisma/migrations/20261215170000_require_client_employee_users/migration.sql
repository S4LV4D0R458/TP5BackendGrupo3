-- Existing rows were linked to users before enforcing required relationships.
ALTER TABLE `clientes` MODIFY `usuarioId` INTEGER NOT NULL;
ALTER TABLE `empleados` MODIFY `usuarioId` INTEGER NOT NULL;
