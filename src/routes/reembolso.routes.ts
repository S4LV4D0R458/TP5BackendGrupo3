
import express from 'express';
import * as ctrl from '../controllers/reembolso.controller.js';
import { createReembolsoValidator, updateReembolsoValidator, cambiarEstadoReembolsoValidator, obtenerIDReembolsoValidator, obtenerVentaReembolsoValidator, obtenerClienteReembolsoValidator, obtenerVentaClienteReembolsoValidator } from '../validators/reembolso.validator.js';
import { verificarAdmin, verificarToken, verificarRol, verificarEmpleado } from '../helper/auth.js';
const router = express.Router();


// Listar todos los reembolsos.
router.get('/', verificarToken, verificarAdmin, ctrl.listar);

// Consultar reembolsos por venta y cliente.
router.get('/venta/:ventaId/cliente/:clienteId', verificarToken, verificarRol(verificarAdmin, verificarEmpleado), obtenerVentaClienteReembolsoValidator, ctrl.obtenerPorVentaCliente);

// Consultar reembolsos de una venta.
router.get('/venta/:ventaId', verificarToken, verificarRol(verificarAdmin, verificarEmpleado), obtenerVentaReembolsoValidator, ctrl.obtenerPorVenta);

// Consultar reembolsos de un cliente.
router.get('/cliente/:clienteId', verificarToken, verificarRol(verificarAdmin, verificarEmpleado), obtenerClienteReembolsoValidator, ctrl.obtenerPorCliente);

// Obtener reembolso por ID.
router.get('/:id', verificarToken, verificarRol(verificarAdmin, verificarEmpleado), obtenerIDReembolsoValidator, ctrl.obtener);

// Crear un reembolso.
router.post('/', verificarToken, verificarRol(verificarAdmin, verificarEmpleado), createReembolsoValidator, ctrl.crear);

// Actualizar reembolso.
router.put('/:id', verificarToken, verificarAdmin, obtenerIDReembolsoValidator, updateReembolsoValidator, ctrl.actualizar);

// Cambiar estado del reembolso.
router.patch('/:id/estado', verificarToken, verificarRol(verificarAdmin, verificarEmpleado), cambiarEstadoReembolsoValidator, ctrl.cambiarEstado);

// Eliminar reembolso.
router.delete('/:id', verificarToken, verificarAdmin, obtenerIDReembolsoValidator, ctrl.eliminar);

export default router;