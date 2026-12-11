
import express from 'express';
import * as ctrl from '../controllers/sucursales.controller.js';

import {
    createSucursalValidator,
    updateSucursalValidator,
    obtenerIDSucursalValidator,
    obtenerCiudadSucursalValidator,
    obtenerProvinciaSucursalValidator,
    obtenerPaisSucursalValidator,
    obtenerEmailSucursalValidator,
    obtenerEstadoSucursalValidator
} from '../validators/sucursales.validator.js';

const router = express.Router();


// Listar todas las sucursales
router.get(
    '/',
    ctrl.listar
);


// Obtener sucursales eliminadas
router.get(
    '/eliminadas',
    ctrl.obtenerEliminadas
);


// Obtener sucursales por ciudad
router.get(
    '/ciudad/:ciudad',
    obtenerCiudadSucursalValidator,
    ctrl.obtenerPorCiudad
);


// Obtener sucursales por provincia
router.get(
    '/provincia/:provincia',
    obtenerProvinciaSucursalValidator,
    ctrl.obtenerPorProvincia
);


// Obtener sucursales por país
router.get(
    '/pais/:pais',
    obtenerPaisSucursalValidator,
    ctrl.obtenerPorPais
);


// Obtener sucursal por email
router.get(
    '/email/:email',
    obtenerEmailSucursalValidator,
    ctrl.obtenerPorEmail
);


// Obtener sucursales por estado
router.get(
    '/estado/:activo',
    obtenerEstadoSucursalValidator,
    ctrl.obtenerPorEstado
);


// Obtener sucursal por ID
router.get(
    '/:id',
    obtenerIDSucursalValidator,
    ctrl.obtener
);


// Crear una sucursal
router.post(
    '/',
    createSucursalValidator,
    ctrl.crear
);


// Actualizar una sucursal
router.patch(
    '/:id',
    obtenerIDSucursalValidator,
    updateSucursalValidator,
    ctrl.actualizar
);


// Restaurar una sucursal eliminada
router.patch(
    '/:id/restaurar',
    obtenerIDSucursalValidator,
    ctrl.restaurar
);


// Eliminar una sucursal (Soft Delete)
router.delete(
    '/:id',
    obtenerIDSucursalValidator,
    ctrl.eliminar
);


export default router;
