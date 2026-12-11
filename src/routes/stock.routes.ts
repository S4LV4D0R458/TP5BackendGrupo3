
import express from 'express';
import * as ctrl from '../controllers/stock.controller.js';

import {
    createStockValidator,
    updateStockValidator,
    obtenerIDStockValidator,
    obtenerProductoStockValidator,
    obtenerSucursalStockValidator,
    obtenerProductoSucursalValidator,
    modificarCantidadStockValidator
} from '../validators/stock.validator.js';

const router = express.Router();


// Lista general de existencias
router.get('/', ctrl.listar);


// Consultar stock por producto y sucursal
router.get(
    '/producto/:productoId/sucursal/:sucursalId',
    obtenerProductoSucursalValidator,
    ctrl.obtenerPorProductoSucursal
);


// Consultar stock de un producto en todas las sucursales
router.get(
    '/producto/:productoId',
    obtenerProductoStockValidator,
    ctrl.obtenerPorProducto
);


// Consultar stock de una sucursal
router.get(
    '/sucursal/:sucursalId',
    obtenerSucursalStockValidator,
    ctrl.obtenerPorSucursal
);


// Obtener stock por ID
router.get(
    '/:id',
    obtenerIDStockValidator,
    ctrl.obtener
);


// Crear registro de stock
router.post(
    '/',
    createStockValidator,
    ctrl.crear
);


// Actualizar stock
router.put(
    '/:id',
    obtenerIDStockValidator,
    updateStockValidator,
    ctrl.actualizar
);


// Incrementar o descontar existencias
router.patch(
    '/:id/cantidad',
    modificarCantidadStockValidator,
    ctrl.modificarCantidad
);


// Eliminar registro de stock
router.delete(
    '/:id',
    obtenerIDStockValidator,
    ctrl.eliminar
);


export default router;
