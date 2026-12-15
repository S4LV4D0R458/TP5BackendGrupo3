
import express from 'express';
import * as ctrl from '../controllers/inventario.controller.js';
import { createInventarioValidator, updateInventarioValidator, obtenerIDInventarioValidator, obtenerSucursalInventarioValidator, obtenerEstadoInventarioValidator, actualizarEstadoInventarioValidator, obtenerSucursalEstadoInventarioValidator } from '../validators/inventario.validator.js';
import { verificarAdmin, verificarToken, verificarAdminSucursal, verificarRol } from '../helper/auth.js';
const router = express.Router();


// Listar todos los inventarios
router.get('/', verificarToken, verificarAdmin, ctrl.listar);


// Obtener inventarios por sucursal y estado
router.get('/sucursal/:sucursalId/estado/:estado', verificarToken, verificarRol(verificarAdmin, verificarAdminSucursal), obtenerSucursalEstadoInventarioValidator, ctrl.obtenerPorSucursalEstado);


// Obtener inventarios por sucursal
router.get('/sucursal/:sucursalId',  verificarToken, verificarRol(verificarAdmin, verificarAdminSucursal), obtenerSucursalInventarioValidator, ctrl.obtenerPorSucursal);


// Obtener inventarios por estado
router.get('/estado/:estado', verificarToken, verificarAdmin, obtenerEstadoInventarioValidator, ctrl.obtenerPorEstado);


// Obtener inventario por ID
router.get('/:id',  verificarToken, verificarRol(verificarAdmin, verificarAdminSucursal), obtenerIDInventarioValidator, ctrl.obtener);


// Crear inventario
router.post('/',  verificarToken, verificarRol(verificarAdmin, verificarAdminSucursal), createInventarioValidator, ctrl.crear);


// Actualizar inventario
router.patch('/:id',  verificarToken, verificarRol(verificarAdmin, verificarAdminSucursal), updateInventarioValidator, ctrl.actualizar);


// Actualizar estado del inventario
router.patch('/:id/estado',  verificarToken, verificarRol(verificarAdmin, verificarAdminSucursal), actualizarEstadoInventarioValidator, ctrl.actualizarEstado);


// Eliminar inventario
router.delete('/:id', verificarToken, verificarAdmin, obtenerIDInventarioValidator, ctrl.eliminar);


export default router;