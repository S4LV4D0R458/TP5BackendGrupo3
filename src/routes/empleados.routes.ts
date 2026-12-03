import express from 'express';
import * as ctrl from '../controllers/empleados.controller.js';
import {
  validarEmpleado,
  validarEmpleadoParcial,
  obtenerIDValidator,
} from '../validators/empleados.validator.js';

const router = express.Router();
// GET: Listar todos los empleados
router.get('/', ctrl.listar);
// GET: Obtener un empleado por su ID
router.get('/:id', obtenerIDValidator, ctrl.obtener);
// POST: Crear un nuevo empleado
router.post('/', validarEmpleado, ctrl.crear);
// PUT: Actualizar un empleado existente
router.put('/:id', obtenerIDValidator, validarEmpleado, ctrl.actualizar);
// PATCH: Actualizar parcialmente un empleado existente
router.patch('/:id', obtenerIDValidator, validarEmpleadoParcial, ctrl.actualizarParcial);
// DELETE: Eliminar un empleado existente (soft delete)
router.delete('/:id', obtenerIDValidator, ctrl.eliminar);

export default router;
