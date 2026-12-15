import express from 'express';
import * as ctrl from '../controllers/movimientoSucursal.controller.js';
import { createMovimientoSucursalValidator, updateMovimientoSucursalValidator, obtenerIDMovimientoSucursalValidator, obtenerProductoMovimientoSucursalValidator, obtenerSucursalMovimientoSucursalValidator, obtenerPedidoMovimientoSucursalValidator, obtenerTipoMovimientoSucursalValidator, obtenerEstadoMovimientoSucursalValidator, actualizarEstadoMovimientoSucursalValidator } from '../validators/movimientoSucursal.validator.js';
import { verificarAdmin, verificarToken, verificarRol, verificarAdminSucursal } from '../helper/auth.js';
const router = express.Router();


// Listar todos los movimientos
router.get('/', verificarToken, verificarAdmin, ctrl.listar);


// Obtener movimientos por producto
router.get('/producto/:productoId', verificarToken, verificarRol(verificarAdmin, verificarAdminSucursal), obtenerProductoMovimientoSucursalValidator, ctrl.obtenerPorProducto);


// Obtener movimientos por sucursal
router.get('/sucursal/:sucursalId', verificarToken, verificarAdmin, obtenerSucursalMovimientoSucursalValidator, ctrl.obtenerPorSucursal);


// Obtener movimientos por pedido
router.get('/pedido/:pedidoId', verificarToken, verificarRol(verificarAdmin, verificarAdminSucursal), obtenerPedidoMovimientoSucursalValidator, ctrl.obtenerPorPedido);


// Obtener movimientos por tipo
router.get('/tipo/:tipo', verificarToken, verificarRol(verificarAdmin, verificarAdminSucursal), obtenerTipoMovimientoSucursalValidator, ctrl.obtenerPorTipo);


// Obtener movimientos por estado
router.get('/estado/:estado', verificarToken, verificarRol(verificarAdmin, verificarAdminSucursal), obtenerEstadoMovimientoSucursalValidator, ctrl.obtenerPorEstado);


// Obtener movimiento por ID
router.get('/:id', verificarToken, verificarRol(verificarAdmin, verificarAdminSucursal), obtenerIDMovimientoSucursalValidator, ctrl.obtener);


// Crear movimiento
router.post('/', verificarToken, verificarRol(verificarAdmin, verificarAdminSucursal), createMovimientoSucursalValidator, ctrl.crear);


// Actualizar movimiento
router.patch('/:id', verificarToken, verificarRol(verificarAdmin, verificarAdminSucursal), updateMovimientoSucursalValidator, ctrl.actualizar);


// Actualizar estado del movimiento
router.patch('/:id/estado', verificarToken, verificarRol(verificarAdmin, verificarAdminSucursal), actualizarEstadoMovimientoSucursalValidator, ctrl.actualizarEstado);


// Eliminar movimiento
router.delete('/:id', verificarToken, verificarAdmin, obtenerIDMovimientoSucursalValidator, ctrl.eliminar);

export default router;