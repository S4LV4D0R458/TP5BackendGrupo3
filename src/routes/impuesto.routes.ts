import express from 'express';
import impuestoController from '../controllers/impuesto.controller.js';
import { createImpuestoValidator, impuestoIDValidator, updateImpuestoValidator, impuestoCodigoValidator } from '../validators/impuesto.validator.js';
import { verificarAdmin, verificarToken, verificarRol, verificarAdminSucursal, verificarEmpleado } from '../helper/auth.js';
const router = express.Router();

// GET: Listar todos los impuestos
router.get('/', verificarToken, verificarAdmin, impuestoController.listar);

// GET: listar solo los impuestos activos
router.get('/activos', verificarToken, verificarRol(verificarAdmin, verificarAdminSucursal, verificarEmpleado), impuestoController.listarActivos);

// GET: Obtener un impuesto por su código
router.get('/codigo/:codigo', verificarToken, verificarRol(verificarAdmin, verificarAdminSucursal, verificarEmpleado), impuestoCodigoValidator, impuestoController.obtenerPorCodigo);

// GET: Obtener un impuesto por su ID
router.get('/:id', verificarToken, verificarRol(verificarAdmin, verificarEmpleado), impuestoIDValidator, impuestoController.obtener);

// POST: Crear un nuevo impuesto
router.post('/', verificarToken, verificarAdmin, createImpuestoValidator, impuestoController.crear);

// PUT: Actualizar un impuesto existente
router.put('/:id', verificarToken, verificarAdmin, updateImpuestoValidator, impuestoController.actualizar);

// PATCH: Desactivar un impuesto existente
router.patch('/:id/desactivar', verificarToken, verificarAdmin, impuestoIDValidator, impuestoController.desactivar);

// DELETE: Eliminar un impuesto existente
router.delete('/:id', verificarToken, verificarAdmin, impuestoIDValidator, impuestoController.eliminar);

export default router;