-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Servidor: 127.0.0.1
-- Tiempo de generación: 11-12-2026 a las 23:41:52
-- Versión del servidor: 10.4.32-MariaDB
-- Versión de PHP: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Base de datos: `distribuidora`
--

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `categorias`
--

CREATE TABLE `categorias` (
  `id` int(11) NOT NULL,
  `nombre` varchar(80) NOT NULL,
  `descripcion` varchar(200) NOT NULL,
  `created_at` datetime(3) NOT NULL DEFAULT current_timestamp(3),
  `updated_at` datetime(3) NOT NULL DEFAULT current_timestamp(3),
  `categoriaPadreId` int(11) DEFAULT NULL,
  `imagen` varchar(200) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `clientes`
--

CREATE TABLE `clientes` (
  `id` int(11) NOT NULL,
  `nombre` varchar(100) NOT NULL,
  `apellido` varchar(100) DEFAULT NULL,
  `empresa` varchar(100) DEFAULT NULL,
  `telefono` varchar(30) NOT NULL,
  `email` varchar(100) NOT NULL,
  `direccion` varchar(150) NOT NULL,
  `ciudad` varchar(80) NOT NULL,
  `created_at` datetime(3) NOT NULL DEFAULT current_timestamp(3),
  `updated_at` datetime(3) NOT NULL DEFAULT current_timestamp(3),
  `DNI` varchar(15) NOT NULL,
  `activo` tinyint(1) NOT NULL DEFAULT 1,
  `codigo_postal` varchar(10) NOT NULL,
  `cuilCuit` varchar(13) NOT NULL,
  `deleted_at` datetime(3) DEFAULT NULL,
  `limite_credito` decimal(12,2) NOT NULL DEFAULT 0.00,
  `pais` varchar(100) NOT NULL,
  `provincia` varchar(100) NOT NULL,
  `razonSocial` varchar(200) DEFAULT NULL,
  `saldo_cuenta_corriente` decimal(12,2) NOT NULL DEFAULT 0.00
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `companias_envio`
--

CREATE TABLE `companias_envio` (
  `id` int(11) NOT NULL,
  `nombre` varchar(100) NOT NULL,
  `telefono` varchar(30) NOT NULL,
  `email` varchar(100) NOT NULL,
  `created_at` datetime(3) NOT NULL DEFAULT current_timestamp(3),
  `updated_at` datetime(3) NOT NULL DEFAULT current_timestamp(3),
  `ciudad` varchar(80) NOT NULL,
  `codigo_postal` varchar(10) NOT NULL,
  `direccion` varchar(150) NOT NULL,
  `imagen` varchar(200) NOT NULL,
  `razon_social` varchar(100) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `detalle_pedido`
--

CREATE TABLE `detalle_pedido` (
  `pedido_id` int(11) NOT NULL,
  `producto_id` int(11) NOT NULL,
  `cantidad` int(11) NOT NULL,
  `precio_unitario` decimal(10,2) NOT NULL,
  `descuento` decimal(5,4) NOT NULL DEFAULT 0.0000,
  `created_at` datetime(3) NOT NULL DEFAULT current_timestamp(3),
  `updated_at` datetime(3) NOT NULL DEFAULT current_timestamp(3),
  `importe_iva` decimal(12,2) NOT NULL DEFAULT 0.00,
  `porcentaje_iva` decimal(5,2) NOT NULL DEFAULT 0.00,
  `subtotal` decimal(12,2) NOT NULL DEFAULT 0.00,
  `total_linea` decimal(12,2) NOT NULL DEFAULT 0.00
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `empleados`
--

CREATE TABLE `empleados` (
  `id` int(11) NOT NULL,
  `nombre` varchar(100) NOT NULL,
  `apellido` varchar(100) NOT NULL,
  `cargo` varchar(80) NOT NULL,
  `email` varchar(100) NOT NULL,
  `telefono` varchar(30) NOT NULL,
  `fecha_ingreso` date NOT NULL,
  `created_at` datetime(3) NOT NULL DEFAULT current_timestamp(3),
  `updated_at` datetime(3) NOT NULL DEFAULT current_timestamp(3),
  `DNI` varchar(15) NOT NULL,
  `activo` tinyint(1) NOT NULL DEFAULT 1,
  `cuil` varchar(20) NOT NULL,
  `deleted_at` datetime(3) DEFAULT NULL,
  `direccion` varchar(100) NOT NULL,
  `edad_empleado` int(11) NOT NULL,
  `provincia` varchar(50) NOT NULL,
  `salario` decimal(12,2) NOT NULL DEFAULT 0.00
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `envios`
--

CREATE TABLE `envios` (
  `id` int(11) NOT NULL,
  `pedido_id` int(11) NOT NULL,
  `fecha_envio` datetime(3) NOT NULL DEFAULT current_timestamp(3),
  `estado` enum('pendiente','enviado','entregado','cancelado','reembolsado') NOT NULL DEFAULT 'pendiente',
  `compania_envio_id` int(11) NOT NULL,
  `created_at` datetime(3) NOT NULL DEFAULT current_timestamp(3),
  `updated_at` datetime(3) NOT NULL DEFAULT current_timestamp(3)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `factura`
--

CREATE TABLE `factura` (
  `id` int(11) NOT NULL,
  `tipo_comprobante` varchar(30) NOT NULL,
  `Punto_de_venta` int(11) NOT NULL,
  `numero_comprobante` varchar(50) NOT NULL,
  `Fecha_emision` datetime(3) NOT NULL,
  `CAE` varchar(14) NOT NULL,
  `Vencimiento_CAE` datetime(3) NOT NULL,
  `ventaId` int(11) NOT NULL,
  `createdAt` datetime(3) NOT NULL DEFAULT current_timestamp(3),
  `updatedAt` datetime(3) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `impuesto`
--

CREATE TABLE `impuesto` (
  `id` int(11) NOT NULL,
  `nombre` varchar(100) NOT NULL,
  `codigo` varchar(30) NOT NULL,
  `porcentaje` decimal(5,2) NOT NULL,
  `descripción` varchar(191) DEFAULT NULL,
  `activo` tinyint(1) NOT NULL DEFAULT 1,
  `createdAt` datetime(3) NOT NULL DEFAULT current_timestamp(3),
  `updatedAt` datetime(3) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `inventario`
--

CREATE TABLE `inventario` (
  `id` int(11) NOT NULL,
  `sucursalId` int(11) NOT NULL,
  `fecha` datetime(3) NOT NULL DEFAULT current_timestamp(3),
  `estado` enum('pendiente','enviado','entregado','cancelado','reembolsado') NOT NULL,
  `observacion` varchar(200) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `lote`
--

CREATE TABLE `lote` (
  `id` int(11) NOT NULL,
  `productoId` int(11) NOT NULL,
  `numeroLote` varchar(50) NOT NULL,
  `fechaFabricado` date NOT NULL,
  `fechaVencimiento` date NOT NULL,
  `cantidad` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `marcas`
--

CREATE TABLE `marcas` (
  `id` int(11) NOT NULL,
  `nombre` varchar(100) NOT NULL,
  `imagen` varchar(200) NOT NULL,
  `descripcion` varchar(200) NOT NULL,
  `created_at` datetime(3) NOT NULL DEFAULT current_timestamp(3),
  `updated_at` datetime(3) NOT NULL DEFAULT current_timestamp(3)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `movimientosucursal`
--

CREATE TABLE `movimientosucursal` (
  `id` int(11) NOT NULL,
  `productoId` int(11) NOT NULL,
  `sucursalId` int(11) NOT NULL,
  `pedidoId` int(11) DEFAULT NULL,
  `tipo` enum('ENTRADA','SALIDA') NOT NULL DEFAULT 'ENTRADA',
  `cantidad` int(11) NOT NULL DEFAULT 0,
  `motivo` varchar(200) DEFAULT NULL,
  `total` int(11) NOT NULL,
  `estado` enum('EN_DESPACHO','SALIENDO_DESPACHO') NOT NULL DEFAULT 'EN_DESPACHO',
  `createdAt` datetime(3) NOT NULL DEFAULT current_timestamp(3),
  `updatedAt` datetime(3) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `pedidos`
--

CREATE TABLE `pedidos` (
  `id` int(11) NOT NULL,
  `cliente_id` int(11) NOT NULL,
  `empleado_id` int(11) NOT NULL,
  `compania_envio_id` int(11) NOT NULL,
  `fecha_pedido` datetime(3) NOT NULL DEFAULT current_timestamp(3),
  `fecha_envio` datetime(3) DEFAULT NULL,
  `estado` enum('pendiente','enviado','entregado','cancelado','reembolsado') NOT NULL DEFAULT 'pendiente',
  `costo_envio` decimal(10,2) NOT NULL DEFAULT 0.00,
  `created_at` datetime(3) NOT NULL DEFAULT current_timestamp(3),
  `updated_at` datetime(3) NOT NULL DEFAULT current_timestamp(3),
  `direccion_de_entrega` varchar(191) NOT NULL,
  `fechaEntrega` datetime NOT NULL,
  `observaciones` varchar(500) DEFAULT NULL,
  `total` decimal(10,2) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `productos`
--

CREATE TABLE `productos` (
  `id` int(11) NOT NULL,
  `nombre` varchar(100) NOT NULL,
  `descripcion` varchar(200) DEFAULT NULL,
  `precio` decimal(10,2) NOT NULL,
  `stock` int(11) NOT NULL DEFAULT 0,
  `categoria_id` int(11) NOT NULL,
  `proveedor_id` int(11) NOT NULL,
  `activo` tinyint(1) NOT NULL DEFAULT 1,
  `created_at` datetime(3) NOT NULL DEFAULT current_timestamp(3),
  `updated_at` datetime(3) NOT NULL DEFAULT current_timestamp(3),
  `Impuestos` int(11) NOT NULL,
  `Unidad_Medida` int(11) NOT NULL,
  `codigo` varchar(50) NOT NULL,
  `imagen` varchar(200) DEFAULT NULL,
  `marca_id` int(11) NOT NULL,
  `peso` decimal(10,3) DEFAULT NULL,
  `stock_minimo` int(11) NOT NULL DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `proveedores`
--

CREATE TABLE `proveedores` (
  `id` int(11) NOT NULL,
  `nombre` varchar(100) NOT NULL,
  `contacto` varchar(100) NOT NULL,
  `telefono` varchar(30) NOT NULL,
  `email` varchar(100) NOT NULL,
  `direccion` varchar(150) NOT NULL,
  `ciudad` varchar(80) NOT NULL,
  `activo` tinyint(1) NOT NULL DEFAULT 1,
  `created_at` datetime(3) NOT NULL DEFAULT current_timestamp(3),
  `updated_at` datetime(3) NOT NULL DEFAULT current_timestamp(3),
  `codigo_postal` varchar(10) NOT NULL,
  `condicion_fiscal` varchar(50) NOT NULL DEFAULT 'Consumidor Final',
  `cuit` varchar(13) NOT NULL,
  `deleted_at` datetime(3) DEFAULT NULL,
  `dias_entrega` int(11) NOT NULL,
  `notas` varchar(200) DEFAULT NULL,
  `pais` varchar(80) NOT NULL,
  `plazo_entrega` int(11) NOT NULL,
  `provincia` varchar(80) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `reembolso`
--

CREATE TABLE `reembolso` (
  `id` int(11) NOT NULL,
  `ventaId` int(11) NOT NULL,
  `clienteId` int(11) NOT NULL,
  `motivo` varchar(200) NOT NULL,
  `estado` enum('pendiente','enviado','entregado','cancelado','reembolsado') NOT NULL DEFAULT 'pendiente',
  `fecha` datetime(3) NOT NULL DEFAULT current_timestamp(3)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `stock`
--

CREATE TABLE `stock` (
  `id` int(11) NOT NULL,
  `productoId` int(11) NOT NULL,
  `sucursalId` int(11) NOT NULL,
  `cantidad` int(11) NOT NULL DEFAULT 0,
  `stockReservado` int(11) NOT NULL DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `sucursales`
--

CREATE TABLE `sucursales` (
  `id` int(11) NOT NULL,
  `nombre` varchar(100) NOT NULL,
  `direccion` varchar(150) NOT NULL,
  `ciudad` varchar(80) NOT NULL,
  `telefono` varchar(30) NOT NULL,
  `provincia` varchar(80) NOT NULL,
  `pais` varchar(80) NOT NULL,
  `email` varchar(100) NOT NULL,
  `codigo_postal` varchar(10) NOT NULL,
  `responsable` varchar(100) NOT NULL,
  `activo` tinyint(1) NOT NULL DEFAULT 1,
  `created_at` datetime(3) NOT NULL DEFAULT current_timestamp(3),
  `updated_at` datetime(3) NOT NULL DEFAULT current_timestamp(3),
  `deleted_at` datetime(3) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `unidad_medida`
--

CREATE TABLE `unidad_medida` (
  `id` int(11) NOT NULL,
  `nombre` varchar(191) NOT NULL,
  `abreviatura` varchar(191) NOT NULL,
  `descripcion` varchar(191) DEFAULT NULL,
  `activo` tinyint(1) NOT NULL DEFAULT 1,
  `createdAt` datetime(3) NOT NULL DEFAULT current_timestamp(3),
  `updatedAt` datetime(3) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `venta`
--

CREATE TABLE `venta` (
  `id` int(11) NOT NULL,
  `numVenta` varchar(150) NOT NULL,
  `clienteId` int(11) NOT NULL,
  `empleadoId` int(11) NOT NULL,
  `fecha` datetime(3) NOT NULL DEFAULT current_timestamp(3),
  `subtotal` decimal(12,2) NOT NULL,
  `descuento` decimal(12,2) NOT NULL DEFAULT 0.00,
  `impuestos` decimal(12,2) NOT NULL DEFAULT 0.00,
  `total` decimal(12,2) NOT NULL,
  `estado` enum('pendiente','pagada','anulada','reembolsada') NOT NULL DEFAULT 'pendiente',
  `tipo_comprobante` varchar(30) NOT NULL DEFAULT 'Factura',
  `eliminado` tinyint(1) NOT NULL DEFAULT 0,
  `deletedAt` datetime(3) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Estructura de tabla para la tabla `_prisma_migrations`
--

CREATE TABLE `_prisma_migrations` (
  `id` varchar(36) NOT NULL,
  `checksum` varchar(64) NOT NULL,
  `finished_at` datetime(3) DEFAULT NULL,
  `migration_name` varchar(255) NOT NULL,
  `logs` text DEFAULT NULL,
  `rolled_back_at` datetime(3) DEFAULT NULL,
  `started_at` datetime(3) NOT NULL DEFAULT current_timestamp(3),
  `applied_steps_count` int(10) UNSIGNED NOT NULL DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Volcado de datos para la tabla `_prisma_migrations`
--

INSERT INTO `_prisma_migrations` (`id`, `checksum`, `finished_at`, `migration_name`, `logs`, `rolled_back_at`, `started_at`, `applied_steps_count`) VALUES
('24e7f37e-bc64-4905-8509-491e30ba50b9', '0bba7ffb6a56f271fd4edfb987bd10632697e84bf7a5ef978d80b996a2fc6ce2', '2026-12-11 13:57:04.947', '20261211135704_primera_version_completa', NULL, NULL, '2026-12-11 13:57:04.104', 1),
('669e9dcf-18d8-4692-b4ea-87f0a42bd011', '5979bb789d3eebb9140a051abc407c1dce0e97ef09805f8f9c6467a713be8f63', '2026-12-11 22:38:38.401', '20261211223838_version_uno_punto_dos', NULL, NULL, '2026-12-11 22:38:38.392', 1),
('cb99f732-2a32-4d3e-9c2f-6063e6ebce23', '17fd414e849a6f4f1eb7c29846d5d8e59e10ea3782b270473ad15ae70c684c45', '2026-12-09 14:39:40.647', '20261104180358_init', NULL, NULL, '2026-12-09 14:39:40.143', 1);

--
-- Índices para tablas volcadas
--

--
-- Indices de la tabla `categorias`
--
ALTER TABLE `categorias`
  ADD PRIMARY KEY (`id`),
  ADD KEY `categorias_categoriaPadreId_idx` (`categoriaPadreId`);

--
-- Indices de la tabla `clientes`
--
ALTER TABLE `clientes`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `clientes_email_key` (`email`),
  ADD UNIQUE KEY `clientes_cuilCuit_key` (`cuilCuit`),
  ADD UNIQUE KEY `clientes_direccion_key` (`direccion`),
  ADD UNIQUE KEY `clientes_DNI_key` (`DNI`),
  ADD KEY `clientes_deleted_at_idx` (`deleted_at`);

--
-- Indices de la tabla `companias_envio`
--
ALTER TABLE `companias_envio`
  ADD PRIMARY KEY (`id`);

--
-- Indices de la tabla `detalle_pedido`
--
ALTER TABLE `detalle_pedido`
  ADD PRIMARY KEY (`pedido_id`,`producto_id`),
  ADD KEY `detalle_pedido_producto_id_fkey` (`producto_id`);

--
-- Indices de la tabla `empleados`
--
ALTER TABLE `empleados`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `empleados_DNI_key` (`DNI`),
  ADD KEY `empleados_deleted_at_idx` (`deleted_at`);

--
-- Indices de la tabla `envios`
--
ALTER TABLE `envios`
  ADD PRIMARY KEY (`id`),
  ADD KEY `envios_pedido_id_fkey` (`pedido_id`),
  ADD KEY `envios_compania_envio_id_fkey` (`compania_envio_id`);

--
-- Indices de la tabla `factura`
--
ALTER TABLE `factura`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `Factura_numero_comprobante_key` (`numero_comprobante`),
  ADD UNIQUE KEY `Factura_CAE_key` (`CAE`),
  ADD UNIQUE KEY `Factura_ventaId_key` (`ventaId`);

--
-- Indices de la tabla `impuesto`
--
ALTER TABLE `impuesto`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `Impuesto_codigo_key` (`codigo`);

--
-- Indices de la tabla `inventario`
--
ALTER TABLE `inventario`
  ADD PRIMARY KEY (`id`),
  ADD KEY `Inventario_sucursalId_idx` (`sucursalId`);

--
-- Indices de la tabla `lote`
--
ALTER TABLE `lote`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `Lote_productoId_numeroLote_key` (`productoId`,`numeroLote`),
  ADD KEY `Lote_productoId_idx` (`productoId`),
  ADD KEY `Lote_fechaVencimiento_idx` (`fechaVencimiento`);

--
-- Indices de la tabla `marcas`
--
ALTER TABLE `marcas`
  ADD PRIMARY KEY (`id`);

--
-- Indices de la tabla `movimientosucursal`
--
ALTER TABLE `movimientosucursal`
  ADD PRIMARY KEY (`id`),
  ADD KEY `movimientoSucursal_productoId_idx` (`productoId`),
  ADD KEY `movimientoSucursal_sucursalId_idx` (`sucursalId`),
  ADD KEY `movimientoSucursal_pedidoId_idx` (`pedidoId`),
  ADD KEY `movimientoSucursal_estado_idx` (`estado`);

--
-- Indices de la tabla `pedidos`
--
ALTER TABLE `pedidos`
  ADD PRIMARY KEY (`id`),
  ADD KEY `pedidos_cliente_id_fkey` (`cliente_id`),
  ADD KEY `pedidos_compania_envio_id_fkey` (`compania_envio_id`),
  ADD KEY `pedidos_empleado_id_fkey` (`empleado_id`);

--
-- Indices de la tabla `productos`
--
ALTER TABLE `productos`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `productos_codigo_key` (`codigo`),
  ADD KEY `productos_categoria_id_fkey` (`categoria_id`),
  ADD KEY `productos_proveedor_id_fkey` (`proveedor_id`),
  ADD KEY `productos_Unidad_Medida_idx` (`Unidad_Medida`),
  ADD KEY `productos_Impuestos_idx` (`Impuestos`),
  ADD KEY `productos_marca_id_fkey` (`marca_id`);

--
-- Indices de la tabla `proveedores`
--
ALTER TABLE `proveedores`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `proveedores_cuit_key` (`cuit`),
  ADD KEY `proveedores_deleted_at_idx` (`deleted_at`);

--
-- Indices de la tabla `reembolso`
--
ALTER TABLE `reembolso`
  ADD PRIMARY KEY (`id`),
  ADD KEY `Reembolso_ventaId_idx` (`ventaId`),
  ADD KEY `Reembolso_clienteId_idx` (`clienteId`);

--
-- Indices de la tabla `stock`
--
ALTER TABLE `stock`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `Stock_productoId_sucursalId_key` (`productoId`,`sucursalId`),
  ADD KEY `Stock_sucursalId_idx` (`sucursalId`);

--
-- Indices de la tabla `sucursales`
--
ALTER TABLE `sucursales`
  ADD PRIMARY KEY (`id`),
  ADD KEY `sucursales_deleted_at_idx` (`deleted_at`);

--
-- Indices de la tabla `unidad_medida`
--
ALTER TABLE `unidad_medida`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `Unidad_Medida_nombre_key` (`nombre`),
  ADD UNIQUE KEY `Unidad_Medida_abreviatura_key` (`abreviatura`);

--
-- Indices de la tabla `venta`
--
ALTER TABLE `venta`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `Venta_numVenta_key` (`numVenta`),
  ADD KEY `Venta_clienteId_idx` (`clienteId`),
  ADD KEY `Venta_empleadoId_idx` (`empleadoId`);

--
-- Indices de la tabla `_prisma_migrations`
--
ALTER TABLE `_prisma_migrations`
  ADD PRIMARY KEY (`id`);

--
-- AUTO_INCREMENT de las tablas volcadas
--

--
-- AUTO_INCREMENT de la tabla `categorias`
--
ALTER TABLE `categorias`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT de la tabla `clientes`
--
ALTER TABLE `clientes`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT de la tabla `companias_envio`
--
ALTER TABLE `companias_envio`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT de la tabla `empleados`
--
ALTER TABLE `empleados`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT de la tabla `envios`
--
ALTER TABLE `envios`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT de la tabla `factura`
--
ALTER TABLE `factura`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT de la tabla `impuesto`
--
ALTER TABLE `impuesto`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT de la tabla `inventario`
--
ALTER TABLE `inventario`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT de la tabla `lote`
--
ALTER TABLE `lote`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT de la tabla `marcas`
--
ALTER TABLE `marcas`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT de la tabla `movimientosucursal`
--
ALTER TABLE `movimientosucursal`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT de la tabla `pedidos`
--
ALTER TABLE `pedidos`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT de la tabla `productos`
--
ALTER TABLE `productos`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT de la tabla `proveedores`
--
ALTER TABLE `proveedores`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT de la tabla `reembolso`
--
ALTER TABLE `reembolso`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT de la tabla `stock`
--
ALTER TABLE `stock`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT de la tabla `sucursales`
--
ALTER TABLE `sucursales`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT de la tabla `unidad_medida`
--
ALTER TABLE `unidad_medida`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT de la tabla `venta`
--
ALTER TABLE `venta`
  MODIFY `id` int(11) NOT NULL AUTO_INCREMENT;

--
-- Restricciones para tablas volcadas
--

--
-- Filtros para la tabla `categorias`
--
ALTER TABLE `categorias`
  ADD CONSTRAINT `categorias_categoriaPadreId_fkey` FOREIGN KEY (`categoriaPadreId`) REFERENCES `categorias` (`id`) ON UPDATE CASCADE;

--
-- Filtros para la tabla `detalle_pedido`
--
ALTER TABLE `detalle_pedido`
  ADD CONSTRAINT `detalle_pedido_pedido_id_fkey` FOREIGN KEY (`pedido_id`) REFERENCES `pedidos` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `detalle_pedido_producto_id_fkey` FOREIGN KEY (`producto_id`) REFERENCES `productos` (`id`) ON UPDATE CASCADE;

--
-- Filtros para la tabla `envios`
--
ALTER TABLE `envios`
  ADD CONSTRAINT `envios_compania_envio_id_fkey` FOREIGN KEY (`compania_envio_id`) REFERENCES `companias_envio` (`id`) ON UPDATE CASCADE,
  ADD CONSTRAINT `envios_pedido_id_fkey` FOREIGN KEY (`pedido_id`) REFERENCES `pedidos` (`id`) ON UPDATE CASCADE;

--
-- Filtros para la tabla `factura`
--
ALTER TABLE `factura`
  ADD CONSTRAINT `Factura_ventaId_fkey` FOREIGN KEY (`ventaId`) REFERENCES `venta` (`id`) ON UPDATE CASCADE;

--
-- Filtros para la tabla `inventario`
--
ALTER TABLE `inventario`
  ADD CONSTRAINT `Inventario_sucursalId_fkey` FOREIGN KEY (`sucursalId`) REFERENCES `sucursales` (`id`) ON UPDATE CASCADE;

--
-- Filtros para la tabla `lote`
--
ALTER TABLE `lote`
  ADD CONSTRAINT `Lote_productoId_fkey` FOREIGN KEY (`productoId`) REFERENCES `productos` (`id`) ON UPDATE CASCADE;

--
-- Filtros para la tabla `movimientosucursal`
--
ALTER TABLE `movimientosucursal`
  ADD CONSTRAINT `movimientoSucursal_pedidoId_fkey` FOREIGN KEY (`pedidoId`) REFERENCES `pedidos` (`id`) ON DELETE SET NULL ON UPDATE CASCADE,
  ADD CONSTRAINT `movimientoSucursal_productoId_fkey` FOREIGN KEY (`productoId`) REFERENCES `productos` (`id`) ON UPDATE CASCADE,
  ADD CONSTRAINT `movimientoSucursal_sucursalId_fkey` FOREIGN KEY (`sucursalId`) REFERENCES `sucursales` (`id`) ON UPDATE CASCADE;

--
-- Filtros para la tabla `pedidos`
--
ALTER TABLE `pedidos`
  ADD CONSTRAINT `pedidos_cliente_id_fkey` FOREIGN KEY (`cliente_id`) REFERENCES `clientes` (`id`) ON UPDATE CASCADE,
  ADD CONSTRAINT `pedidos_compania_envio_id_fkey` FOREIGN KEY (`compania_envio_id`) REFERENCES `companias_envio` (`id`) ON UPDATE CASCADE,
  ADD CONSTRAINT `pedidos_empleado_id_fkey` FOREIGN KEY (`empleado_id`) REFERENCES `empleados` (`id`) ON UPDATE CASCADE;

--
-- Filtros para la tabla `productos`
--
ALTER TABLE `productos`
  ADD CONSTRAINT `productos_Impuestos_fkey` FOREIGN KEY (`Impuestos`) REFERENCES `impuesto` (`id`) ON UPDATE CASCADE,
  ADD CONSTRAINT `productos_Unidad_Medida_fkey` FOREIGN KEY (`Unidad_Medida`) REFERENCES `unidad_medida` (`id`) ON UPDATE CASCADE,
  ADD CONSTRAINT `productos_categoria_id_fkey` FOREIGN KEY (`categoria_id`) REFERENCES `categorias` (`id`) ON UPDATE CASCADE,
  ADD CONSTRAINT `productos_marca_id_fkey` FOREIGN KEY (`marca_id`) REFERENCES `marcas` (`id`) ON UPDATE CASCADE,
  ADD CONSTRAINT `productos_proveedor_id_fkey` FOREIGN KEY (`proveedor_id`) REFERENCES `proveedores` (`id`) ON UPDATE CASCADE;

--
-- Filtros para la tabla `reembolso`
--
ALTER TABLE `reembolso`
  ADD CONSTRAINT `Reembolso_clienteId_fkey` FOREIGN KEY (`clienteId`) REFERENCES `clientes` (`id`) ON UPDATE CASCADE,
  ADD CONSTRAINT `Reembolso_ventaId_fkey` FOREIGN KEY (`ventaId`) REFERENCES `venta` (`id`) ON UPDATE CASCADE;

--
-- Filtros para la tabla `stock`
--
ALTER TABLE `stock`
  ADD CONSTRAINT `Stock_productoId_fkey` FOREIGN KEY (`productoId`) REFERENCES `productos` (`id`) ON UPDATE CASCADE,
  ADD CONSTRAINT `Stock_sucursalId_fkey` FOREIGN KEY (`sucursalId`) REFERENCES `sucursales` (`id`) ON UPDATE CASCADE;

--
-- Filtros para la tabla `venta`
--
ALTER TABLE `venta`
  ADD CONSTRAINT `Venta_clienteId_fkey` FOREIGN KEY (`clienteId`) REFERENCES `clientes` (`id`) ON UPDATE CASCADE,
  ADD CONSTRAINT `Venta_empleadoId_fkey` FOREIGN KEY (`empleadoId`) REFERENCES `empleados` (`id`) ON UPDATE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
