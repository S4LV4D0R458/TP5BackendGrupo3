-- Product commercial fields
ALTER TABLE `productos`
    ADD COLUMN `peso` DECIMAL(10, 3) NULL,
    ADD COLUMN `stock_minimo` INTEGER NOT NULL DEFAULT 0,
    MODIFY COLUMN `descripcion` VARCHAR(200) NULL,
    MODIFY COLUMN `imagen` VARCHAR(200) NULL;

-- Customer account fields and soft delete
ALTER TABLE `clientes`
    ADD COLUMN `razonSocial` VARCHAR(200) NULL,
    ADD COLUMN `saldo_cuenta_corriente` DECIMAL(12, 2) NOT NULL DEFAULT 0,
    ADD COLUMN `limite_credito` DECIMAL(12, 2) NOT NULL DEFAULT 0,
    ADD INDEX `clientes_deleted_at_idx` (`deleted_at`);

-- Employee salary and soft delete name
ALTER TABLE `empleados`
    ADD COLUMN `salario` DECIMAL(12, 2) NOT NULL DEFAULT 0,
    CHANGE COLUMN `delete_at` `deleted_at` DATETIME(3) NULL,
    DROP INDEX `empleados_delete_at_idx`,
    ADD INDEX `empleados_deleted_at_idx` (`deleted_at`);

-- Supplier purchase conditions and soft delete index
ALTER TABLE `proveedores`
    ADD COLUMN `condicion_fiscal` VARCHAR(50) NOT NULL DEFAULT 'Consumidor Final',
    ADD INDEX `proveedores_deleted_at_idx` (`deleted_at`);

-- Shipping postal code
ALTER TABLE `companias_envio`
    MODIFY COLUMN `codigo_postal` VARCHAR(10) NOT NULL;

-- Order commercial fields
ALTER TABLE `pedidos`
    ADD COLUMN `observaciones` VARCHAR(500) NULL;

-- Historical line values and IVA
ALTER TABLE `detalle_pedido`
    MODIFY COLUMN `descuento` DECIMAL(5, 4) NOT NULL DEFAULT 0.0000,
    ADD COLUMN `subtotal` DECIMAL(12, 2) NOT NULL DEFAULT 0.00,
    ADD COLUMN `porcentaje_iva` DECIMAL(5, 2) NOT NULL DEFAULT 0.00,
    ADD COLUMN `importe_iva` DECIMAL(12, 2) NOT NULL DEFAULT 0.00,
    ADD COLUMN `total_linea` DECIMAL(12, 2) NOT NULL DEFAULT 0.00;

-- Branch status and soft delete index
ALTER TABLE `sucursales`
    ADD COLUMN `activo` BOOLEAN NOT NULL DEFAULT true,
    ADD INDEX `sucursales_deleted_at_idx` (`deleted_at`);

-- Optional order relation for manual stock movements
ALTER TABLE `movimientoSucursal`
    MODIFY COLUMN `pedidoId` INTEGER NULL,
    ADD COLUMN `tipo` ENUM('ENTRADA', 'SALIDA') NOT NULL DEFAULT 'ENTRADA',
    ADD COLUMN `cantidad` INTEGER NOT NULL DEFAULT 0,
    ADD COLUMN `motivo` VARCHAR(200) NULL;

-- Sales and invoices
ALTER TABLE `Venta`
    ADD COLUMN `estado` ENUM('pendiente', 'pagada', 'anulada', 'reembolsada') NOT NULL DEFAULT 'pendiente',
    ADD COLUMN `tipo_comprobante` VARCHAR(30) NOT NULL DEFAULT 'Factura';

ALTER TABLE `Factura`
    CHANGE COLUMN `tipo` `tipo_comprobante` VARCHAR(30) NOT NULL,
    CHANGE COLUMN `nro` `numero_comprobante` VARCHAR(50) NOT NULL;
