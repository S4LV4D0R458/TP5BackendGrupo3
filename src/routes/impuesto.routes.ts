import express from 'express';
import impuestoController from '../controllers/impuesto.controller.js';
import { createImpuestoValidator, impuestoIDValidator, updateImpuestoValidator, impuestoCodigoValidator } from '../validators/impuesto.validator.js';

const router = express.Router();

// GET: Listar todos los impuestos
router.get('/',impuestoController.listar);

// GET: listar solo los impuestos activos
router.get('/activos', impuestoController.listarActivos);

// GET: Obtener un impuesto por su código
router.get('/codigo/:codigo', impuestoCodigoValidator, impuestoController.obtenerPorCodigo);

// GET: Obtener un impuesto por su ID
router.get('/:id', impuestoIDValidator, impuestoController.obtener);

// POST: Crear un nuevo impuesto
router.post('/', createImpuestoValidator, impuestoController.crear);

// PUT: Actualizar un impuesto existente
router.put('/:id', updateImpuestoValidator, impuestoController.actualizar);

// PATCH: Desactivar un impuesto existente
router.patch('/:id/desactivar', impuestoIDValidator, impuestoController.desactivar);

// DELETE: Eliminar un impuesto existente
router.delete('/:id', impuestoIDValidator, impuestoController.eliminar);

export default router;