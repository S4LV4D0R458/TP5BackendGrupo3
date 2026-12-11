import express from 'express';
import * as ctrl from '../controllers/proveedores.controller.js';
import {
    createProveedorValidator,
    updateProveedorValidator,
    obtenerIDProveedorValidator,
    obtenerNombreProveedorValidator,
    obtenerCuitProveedorValidator,
    obtenerCiudadProveedorValidator,
    obtenerProvinciaProveedorValidator
} from '../validators/proveedores.validator.js';
const router = express.Router();


// Listar todos los proveedores.
router.get('/', ctrl.listar);

// Obtener proveedores por nombre.
router.get('/nombre/:nombre', obtenerNombreProveedorValidator, ctrl.obtenerPorNombre);


// Obtener proveedor por CUIT.
router.get('/cuit/:cuit', obtenerCuitProveedorValidator, ctrl.obtenerPorCuit);

// Obtener proveedores por ciudad.
router.get('/ciudad/:ciudad', obtenerCiudadProveedorValidator, ctrl.obtenerPorCiudad);


// Obtener proveedores por provincia.
router.get('/provincia/:provincia', obtenerProvinciaProveedorValidator, ctrl.obtenerPorProvincia);


// Obtener proveedores activos.
router.get('/activos', ctrl.obtenerActivos);


// Obtener proveedores inactivos.
router.get('/inactivos', ctrl.obtenerInactivos);


// Obtener proveedores eliminados lógicamente.
router.get('/eliminados', ctrl.obtenerEliminados);


// Obtener productos asociados a un proveedor.
router.get('/:id/productos', obtenerIDProveedorValidator, ctrl.obtenerProductos);


// Obtener proveedor por ID.
router.get('/:id', obtenerIDProveedorValidator, ctrl.obtener);


// Crear proveedor.
router.post('/', createProveedorValidator, ctrl.crear);


// Actualizar proveedor.
router.patch('/:id', obtenerIDProveedorValidator, updateProveedorValidator, ctrl.actualizar);


// Restaurar proveedor eliminado.
router.patch('/:id/restaurar', obtenerIDProveedorValidator, ctrl.restaurar);

// Eliminar proveedor (Soft Delete).
router.delete('/:id', obtenerIDProveedorValidator, ctrl.eliminar);

export default router;