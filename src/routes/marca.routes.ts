
import express from 'express';
import * as ctrl from '../controllers/marca.controller.js';
import { createMarcaValidator, updateMarcaValidator, obtenerIDMarcaValidator, obtenerPorNombreMarcaValidator } from '../validators/marca.validator.js';
import { verificarAdmin, verificarToken, verificarRol, verificarAdminSucursal, verificarEmpleado } from '../helper/auth.js';
const router = express.Router();

// Listar todas las marcas
router.get('/', verificarToken, verificarRol(verificarAdmin, verificarEmpleado, verificarAdminSucursal), ctrl.listar);

// Obtener marcas que tengan productos asociados
router.get('/con-productos', verificarToken, verificarRol(verificarAdmin, verificarEmpleado, verificarAdminSucursal), ctrl.obtenerConProductos);

// Obtener una marca por nombre
router.get('/nombre/:nombre', verificarToken, verificarRol(verificarAdmin, verificarEmpleado, verificarAdminSucursal), obtenerPorNombreMarcaValidator, ctrl.obtenerPorNombre);

// Obtener una marca por ID
router.get('/:id', verificarToken, verificarRol(verificarAdmin, verificarEmpleado, verificarAdminSucursal), obtenerIDMarcaValidator, ctrl.obtener);

// Crear una marca
router.post('/', verificarToken, verificarAdmin, createMarcaValidator, ctrl.crear);

// Actualizar una marca
router.patch('/:id', verificarToken, verificarAdmin, obtenerIDMarcaValidator, updateMarcaValidator, ctrl.actualizar);

// Eliminar una marca
router.delete('/:id', verificarToken, verificarAdmin, obtenerIDMarcaValidator, ctrl.eliminar);

export default router;
