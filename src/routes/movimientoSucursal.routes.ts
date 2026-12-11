
import express from 'express';

import * as ctrl from '../controllers/movimientoSucursal.controller.js';

import {
    createMovimientoSucursalValidator,
    updateMovimientoSucursalValidator,
    obtenerIDMovimientoSucursalValidator,
    obtenerProductoMovimientoSucursalValidator,
    obtenerSucursalMovimientoSucursalValidator,
    obtenerPedidoMovimientoSucursalValidator,
    obtenerTipoMovimientoSucursalValidator,
    obtenerEstadoMovimientoSucursalValidator,
    actualizarEstadoMovimientoSucursalValidator
} from '../validators/movimientoSucursal.validator.js';

const router = express.Router();


// Listar todos los movimientos
router.get(
    '/',
    ctrl.listar
);


// Obtener movimientos por producto
router.get(
    '/producto/:productoId',
    obtenerProductoMovimientoSucursalValidator,
    ctrl.obtenerPorProducto
);


// Obtener movimientos por sucursal
router.get(
    '/sucursal/:sucursalId',
    obtenerSucursalMovimientoSucursalValidator,
    ctrl.obtenerPorSucursal
);


// Obtener movimientos por pedido
router.get(
    '/pedido/:pedidoId',
    obtenerPedidoMovimientoSucursalValidator,
    ctrl.obtenerPorPedido
);


// Obtener movimientos por tipo
router.get(
    '/tipo/:tipo',
    obtenerTipoMovimientoSucursalValidator,
    ctrl.obtenerPorTipo
);


// Obtener movimientos por estado
router.get(
    '/estado/:estado',
    obtenerEstadoMovimientoSucursalValidator,
    ctrl.obtenerPorEstado
);


// Obtener movimiento por ID
router.get(
    '/:id',
    obtenerIDMovimientoSucursalValidator,
    ctrl.obtener
);


// Crear movimiento
router.post(
    '/',
    createMovimientoSucursalValidator,
    ctrl.crear
);


// Actualizar movimiento
router.patch(
    '/:id',
    updateMovimientoSucursalValidator,
    ctrl.actualizar
);


// Actualizar estado del movimiento
router.patch(
    '/:id/estado',
    actualizarEstadoMovimientoSucursalValidator,
    ctrl.actualizarEstado
);


// Eliminar movimiento
router.delete(
    '/:id',
    obtenerIDMovimientoSucursalValidator,
    ctrl.eliminar
);


export default router;
