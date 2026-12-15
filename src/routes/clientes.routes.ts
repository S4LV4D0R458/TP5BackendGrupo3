import express from 'express';
import * as ctrl from '../controllers/clientes.controller.js';
import { createClienteValidator, updateClienteValidator, obtenerIDClienteValidator, obtenerPorNombreValidator, obtenerPorApellidoValidator, obtenerPorEmpresaValidator, obtenerPorCuilCuitValidator, obtenerPorCiudadValidator, obtenerPorProvinciaValidator } from '../validators/clientes.validator.js';
import { verificarAdmin, verificarToken, verificarEmpleado, verificarRol } from '../helper/auth.js';
const router = express.Router();

// GET: Listar todos los clientes
router.get('/', verificarToken, verificarAdmin, ctrl.listar);

// GET: Listar clientes eliminados
router.get('/eliminados', verificarToken, verificarAdmin, ctrl.obtenerEliminados);

// GET: Obtener clientes por nombre.
router.get('/nombre/:nombre', verificarToken, verificarRol(verificarAdmin, verificarEmpleado), obtenerPorNombreValidator, ctrl.obtenerPorNombre);

// GET: Obtener clientes por apellido.
router.get('/apellido/:apellido', verificarToken, verificarRol(verificarAdmin, verificarEmpleado), obtenerPorApellidoValidator, ctrl.obtenerPorApellido);

// GET: Obtener clientes por empresa.
router.get('/empresa/:empresa', verificarToken, verificarRol(verificarAdmin, verificarEmpleado), obtenerPorEmpresaValidator, ctrl.obtenerPorEmpresa);

// GET: Obtener clientes por CUIL/CUIT.
router.get('/cuil-cuit/:cuilCuit', verificarToken, verificarRol(verificarAdmin, verificarEmpleado), obtenerPorCuilCuitValidator, ctrl.obtenerPorCuilCuit);

// GET: Obtener clientes por ciudad.
router.get('/ciudad/:ciudad', verificarToken, verificarRol(verificarAdmin, verificarEmpleado), obtenerPorCiudadValidator, ctrl.obtenerPorCiudad);

// GET: Obtener clientes por provincia.
router.get('/provincia/:provincia', verificarToken, verificarRol(verificarAdmin, verificarEmpleado), obtenerPorProvinciaValidator, ctrl.obtenerPorProvincia);

// GET: Obtener un cliente con sus relaciones.
router.get('/:id/relaciones', verificarToken, verificarRol(verificarAdmin, verificarEmpleado), obtenerIDClienteValidator, ctrl.obtenerRelaciones);

// GET: Obtener un cliente por ID.
router.get('/:id', verificarToken, verificarRol(verificarAdmin, verificarEmpleado), obtenerIDClienteValidator, ctrl.obtener);

// POST: Crear un cliente.
router.post('/', verificarToken, verificarAdmin, createClienteValidator, ctrl.crear);

// PATCH: Actualizar parcialmente un cliente.
router.patch('/:id', verificarToken, verificarAdmin, obtenerIDClienteValidator, updateClienteValidator, ctrl.actualizar);

// DELETE: Eliminar un cliente (Soft Delete).
router.delete('/:id', verificarToken, verificarAdmin, obtenerIDClienteValidator, ctrl.eliminar);

// PATCH: Restaurar un cliente eliminado.
router.patch('/:id/restaurar', verificarToken, verificarAdmin, obtenerIDClienteValidator, ctrl.restaurar);

export default router;