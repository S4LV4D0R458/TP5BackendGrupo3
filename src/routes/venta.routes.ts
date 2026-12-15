
import express from 'express';
import * as ctrl from '../controllers/venta.controller.js';
import { createVentaValidator, updateVentaValidator, obtenerIDVentaValidator, obtenerPorNumeroValidator, obtenerPorClienteValidator, obtenerPorEmpleadoValidator, obtenerPorEstadoValidator } from '../validators/venta.validator.js';
import { verificarAdmin, verificarToken, verificarEmpleado, verificarRol } from '../helper/auth.js';
const router = express.Router();

// Listar todas las ventas.
router.get('/', verificarToken, verificarAdmin, ctrl.listar);

// Listar ventas eliminadas.
router.get('/eliminadas', verificarToken, verificarAdmin, ctrl.listarEliminadas);

// Obtener una venta por número.
router.get('/numero/:numVenta', verificarToken, verificarRol(verificarAdmin, verificarEmpleado), obtenerPorNumeroValidator, ctrl.obtenerPorNumero);

// Obtener ventas de un cliente.
router.get('/cliente/:clienteId', verificarToken, verificarRol(verificarAdmin, verificarEmpleado), obtenerPorClienteValidator, ctrl.obtenerPorCliente);

// Obtener ventas de un empleado.
router.get('/empleado/:empleadoId', verificarToken, verificarAdmin, obtenerPorEmpleadoValidator, ctrl.obtenerPorEmpleado);

// Obtener ventas por estado.
router.get('/estado/:estado', verificarToken, verificarRol(verificarAdmin, verificarEmpleado), obtenerPorEstadoValidator, ctrl.obtenerPorEstado);

// Obtener una venta por ID.
router.get('/:id', verificarToken, verificarRol(verificarAdmin, verificarEmpleado), obtenerIDVentaValidator, ctrl.obtener);

// Registrar una venta.
router.post('/', verificarToken, verificarRol(verificarAdmin, verificarEmpleado), createVentaValidator, ctrl.crear);

// Actualizar una venta.
router.put('/:id', verificarToken, verificarAdmin, obtenerIDVentaValidator, updateVentaValidator, ctrl.actualizar);

// Anular una venta (Soft Delete).
router.delete('/:id', verificarToken, verificarAdmin, obtenerIDVentaValidator, ctrl.eliminar);

export default router;