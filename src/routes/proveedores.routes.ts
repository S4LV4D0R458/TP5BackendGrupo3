import express from 'express';
import * as ctrl from '../controllers/proveedores.controller.js';
import { createProveedorValidator, updateProveedorValidator, obtenerIDProveedorValidator, obtenerNombreProveedorValidator, obtenerCuitProveedorValidator, obtenerCiudadProveedorValidator, obtenerProvinciaProveedorValidator } from '../validators/proveedores.validator.js';
import { verificarAdmin, verificarToken, verificarEmpleado, verificarRol } from '../helper/auth.js';
const router = express.Router();


// Listar todos los proveedores.
router.get('/', verificarToken, verificarAdmin, ctrl.listar);

// Obtener proveedores por nombre.
router.get('/nombre/:nombre', verificarToken, verificarRol(verificarAdmin, verificarEmpleado), obtenerNombreProveedorValidator, ctrl.obtenerPorNombre);

// Obtener proveedor por CUIT.
router.get('/cuit/:cuit', verificarToken, verificarAdmin, obtenerCuitProveedorValidator, ctrl.obtenerPorCuit);

// Obtener proveedores por ciudad.
router.get('/ciudad/:ciudad', verificarToken, verificarAdmin, obtenerCiudadProveedorValidator, ctrl.obtenerPorCiudad);

// Obtener proveedores por provincia.
router.get('/provincia/:provincia', verificarToken, verificarAdmin, obtenerProvinciaProveedorValidator, ctrl.obtenerPorProvincia);

// Obtener proveedores activos.
router.get('/activos', verificarToken, verificarRol(verificarAdmin, verificarEmpleado), ctrl.obtenerActivos);

// Obtener proveedores inactivos.
router.get('/inactivos', verificarToken, verificarAdmin, ctrl.obtenerInactivos);

// Obtener proveedores eliminados lógicamente.
router.get('/eliminados', verificarToken, verificarAdmin, ctrl.obtenerEliminados);

// Obtener productos asociados a un proveedor.
router.get('/:id/productos', verificarToken, verificarRol(verificarAdmin, verificarEmpleado), obtenerIDProveedorValidator, ctrl.obtenerProductos);

// Obtener proveedor por ID.
router.get('/:id', verificarToken, verificarRol(verificarAdmin, verificarEmpleado), obtenerIDProveedorValidator, ctrl.obtener);

// Crear proveedor.
router.post('/', verificarToken, verificarAdmin, createProveedorValidator, ctrl.crear);

// Actualizar proveedor.
router.patch('/:id', verificarToken, verificarAdmin, obtenerIDProveedorValidator, updateProveedorValidator, ctrl.actualizar);

// Restaurar proveedor eliminado.
router.patch('/:id/restaurar', verificarToken, verificarAdmin, obtenerIDProveedorValidator, ctrl.restaurar);

// Eliminar proveedor (Soft Delete).
router.delete('/:id', verificarToken, verificarAdmin, obtenerIDProveedorValidator, ctrl.eliminar);

export default router;