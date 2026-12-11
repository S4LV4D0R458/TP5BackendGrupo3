
import express from 'express';
import * as ctrl from '../controllers/reembolso.controller.js';

import {
    createReembolsoValidator,
    updateReembolsoValidator,
    cambiarEstadoReembolsoValidator,
    obtenerIDReembolsoValidator,
    obtenerVentaReembolsoValidator,
    obtenerClienteReembolsoValidator,
    obtenerVentaClienteReembolsoValidator
} from '../validators/reembolso.validator.js';

const router = express.Router();


// Listar todos los reembolsos
router.get(
    '/',
    ctrl.listar
);


// Consultar reembolsos por venta y cliente
router.get(
    '/venta/:ventaId/cliente/:clienteId',
    obtenerVentaClienteReembolsoValidator,
    ctrl.obtenerPorVentaCliente
);


// Consultar reembolsos de una venta
router.get(
    '/venta/:ventaId',
    obtenerVentaReembolsoValidator,
    ctrl.obtenerPorVenta
);


// Consultar reembolsos de un cliente
router.get(
    '/cliente/:clienteId',
    obtenerClienteReembolsoValidator,
    ctrl.obtenerPorCliente
);


// Obtener reembolso por ID
router.get(
    '/:id',
    obtenerIDReembolsoValidator,
    ctrl.obtener
);


// Crear un reembolso
router.post(
    '/',
    createReembolsoValidator,
    ctrl.crear
);


// Actualizar reembolso
router.put(
    '/:id',
    obtenerIDReembolsoValidator,
    updateReembolsoValidator,
    ctrl.actualizar
);


// Cambiar estado del reembolso
router.patch(
    '/:id/estado',
    cambiarEstadoReembolsoValidator,
    ctrl.cambiarEstado
);


// Eliminar reembolso
router.delete(
    '/:id',
    obtenerIDReembolsoValidator,
    ctrl.eliminar
);


export default router;
