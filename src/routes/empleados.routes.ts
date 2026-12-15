
import express from 'express';
import * as ctrl from '../controllers/empleados.controller.js';
import { createEmpleadoValidator, updateEmpleadoValidator, obtenerIDEmpleadoValidator, obtenerPorNombreValidator, obtenerPorApellidoValidator, obtenerPorCargoValidator } from '../validators/empleados.validator.js';
import { verificarAdmin, verificarToken, verificarRol } from '../helper/auth.js';

const router = express.Router();

// Todas las rutas requieren autenticación como ADMIN
router.use(verificarToken, verificarAdmin);

// GET: Listar todos los empleados.
router.get('/', ctrl.listar);

// GET: Listar empleados eliminados.
router.get('/eliminados', ctrl.obtenerEliminados);

// GET: Obtener empleados por nombre.
router.get('/nombre/:nombre', obtenerPorNombreValidator, ctrl.obtenerPorNombre);

// GET: Obtener empleados por apellido.
router.get('/apellido/:apellido', obtenerPorApellidoValidator, ctrl.obtenerPorApellido);

// GET: Obtener empleados por cargo.
router.get('/cargo/:cargo', obtenerPorCargoValidator, ctrl.obtenerPorCargo);

// GET: Obtener pedidos de un empleado.
router.get('/:id/pedidos', obtenerIDEmpleadoValidator, ctrl.obtenerPedidos);

// GET: Obtener ventas de un empleado.
router.get('/:id/ventas', obtenerIDEmpleadoValidator, ctrl.obtenerVentas);

// GET: Obtener un empleado por ID.
router.get('/:id', obtenerIDEmpleadoValidator, ctrl.obtener);

// POST: Crear un empleado.
router.post('/', createEmpleadoValidator, ctrl.crear);

// PUT: Actualizar un empleado.
router.put('/:id', obtenerIDEmpleadoValidator, updateEmpleadoValidator, ctrl.actualizar);

// DELETE: Eliminar un empleado (Soft Delete).
router.delete('/:id', obtenerIDEmpleadoValidator, ctrl.eliminar);

// PATCH: Restaurar un empleado eliminado.
router.patch('/:id/restaurar', obtenerIDEmpleadoValidator, ctrl.restaurar);

export default router;
