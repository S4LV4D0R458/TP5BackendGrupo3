
import express from 'express';
import * as ctrl from '../controllers/sucursales.controller.js';
import { createSucursalValidator, updateSucursalValidator, obtenerIDSucursalValidator, obtenerCiudadSucursalValidator, obtenerProvinciaSucursalValidator, obtenerPaisSucursalValidator, obtenerEmailSucursalValidator, obtenerEstadoSucursalValidator } from '../validators/sucursales.validator.js';
import { verificarAdmin, verificarToken, verificarRol, verificarAdminSucursal } from '../helper/auth.js';
const router = express.Router();


// Listar todas las sucursales.
router.get('/', verificarToken, verificarRol(verificarAdmin, verificarAdminSucursal), ctrl.listar);

// Obtener sucursales eliminadas.
router.get('/eliminadas', verificarToken, verificarAdmin, ctrl.obtenerEliminadas);

// Obtener sucursales por ciudad.
router.get('/ciudad/:ciudad', verificarToken, verificarRol(verificarAdmin, verificarAdminSucursal), obtenerCiudadSucursalValidator, ctrl.obtenerPorCiudad);

// Obtener sucursales por provincia.
router.get('/provincia/:provincia', verificarToken, verificarRol(verificarAdmin, verificarAdminSucursal), obtenerProvinciaSucursalValidator, ctrl.obtenerPorProvincia);

// Obtener sucursales por país.
router.get('/pais/:pais', verificarToken, verificarRol(verificarAdmin, verificarAdminSucursal), obtenerPaisSucursalValidator, ctrl.obtenerPorPais);

// Obtener sucursal por email.
router.get('/email/:email', verificarToken, verificarAdmin, obtenerEmailSucursalValidator, ctrl.obtenerPorEmail);

// Obtener sucursales por estado.
router.get('/estado/:activo', verificarToken, verificarAdmin, obtenerEstadoSucursalValidator, ctrl.obtenerPorEstado);

// Obtener sucursal por ID.
router.get('/:id', verificarToken, verificarRol(verificarAdmin, verificarAdminSucursal), obtenerIDSucursalValidator, ctrl.obtener);

// Crear una sucursal.
router.post('/', verificarToken, verificarAdmin, createSucursalValidator, ctrl.crear);

// Actualizar una sucursal.
router.patch('/:id', verificarToken, verificarAdmin, obtenerIDSucursalValidator, updateSucursalValidator, ctrl.actualizar);

// Restaurar una sucursal eliminada.
router.patch('/:id/restaurar', verificarToken, verificarAdmin, obtenerIDSucursalValidator, ctrl.restaurar);

// Eliminar una sucursal (Soft Delete).
router.delete('/:id', verificarToken, verificarAdmin, obtenerIDSucursalValidator, ctrl.eliminar);

export default router;