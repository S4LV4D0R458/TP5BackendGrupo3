
import express from 'express';
import * as ctrl from '../controllers/inventario.controller.js';

import {
    createInventarioValidator,
    updateInventarioValidator,
    obtenerIDInventarioValidator,
    obtenerSucursalInventarioValidator,
    obtenerEstadoInventarioValidator,
    actualizarEstadoInventarioValidator,
    obtenerSucursalEstadoInventarioValidator
} from '../validators/inventario.validator.js';

const router = express.Router();


// Listar todos los inventarios
router.get(
    '/',
    ctrl.listar
);


// Obtener inventarios por sucursal y estado
router.get(
    '/sucursal/:sucursalId/estado/:estado',
    obtenerSucursalEstadoInventarioValidator,
    ctrl.obtenerPorSucursalEstado
);


// Obtener inventarios por sucursal
router.get(
    '/sucursal/:sucursalId',
    obtenerSucursalInventarioValidator,
    ctrl.obtenerPorSucursal
);


// Obtener inventarios por estado
router.get(
    '/estado/:estado',
    obtenerEstadoInventarioValidator,
    ctrl.obtenerPorEstado
);


// Obtener inventario por ID
router.get(
    '/:id',
    obtenerIDInventarioValidator,
    ctrl.obtener
);


// Crear inventario
router.post(
    '/',
    createInventarioValidator,
    ctrl.crear
);


// Actualizar inventario
router.patch(
    '/:id',
    updateInventarioValidator,
    ctrl.actualizar
);


// Actualizar estado del inventario
router.patch(
    '/:id/estado',
    actualizarEstadoInventarioValidator,
    ctrl.actualizarEstado
);


// Eliminar inventario
router.delete(
    '/:id',
    obtenerIDInventarioValidator,
    ctrl.eliminar
);


export default router;
