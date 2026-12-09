
import express from 'express';
import * as ctrl from '../controllers/venta.controller.js';
import {
    createVentaValidator,
    updateVentaValidator,
    obtenerIDVentaValidator,
    obtenerPorNumeroValidator,
    obtenerPorClienteValidator,
    obtenerPorEmpleadoValidator,
    obtenerPorEstadoValidator
} from '../validators/venta.validator.js';

const router = express.Router();

// Listar todas las ventas.
router.get('/', ctrl.listar);

// Rutas específicas: deben declararse antes de /:id.

// Listar ventas eliminadas.
router.get('/eliminadas', ctrl.listarEliminadas);

// Obtener una venta por número.
router.get('/numero/:numVenta', obtenerPorNumeroValidator, ctrl.obtenerPorNumero);

// Obtener ventas de un cliente.
router.get('/cliente/:clienteId', obtenerPorClienteValidator, ctrl.obtenerPorCliente);

// Obtener ventas de un empleado.
router.get('/empleado/:empleadoId', obtenerPorEmpleadoValidator, ctrl.obtenerPorEmpleado);

// Obtener ventas por estado.
router.get('/estado/:estado', obtenerPorEstadoValidator, ctrl.obtenerPorEstado);


// Obtener una venta por ID.
router.get('/:id', obtenerIDVentaValidator, ctrl.obtener);

// Registrar una venta.
router.post('/', createVentaValidator, ctrl.crear);

// Actualizar una venta.
router.put('/:id', obtenerIDVentaValidator, updateVentaValidator, ctrl.actualizar);

// Anular una venta (Soft Delete)
router.delete('/:id', obtenerIDVentaValidator, ctrl.eliminar);

export default router;