
import express from 'express';
import * as ctrl from '../controllers/stock.controller.js';
import { createStockValidator, updateStockValidator, obtenerIDStockValidator, obtenerProductoStockValidator, obtenerSucursalStockValidator, obtenerProductoSucursalValidator, modificarCantidadStockValidator } from '../validators/stock.validator.js';
import { verificarToken, verificarRol, verificarAdmin, verificarAdminSucursal, verificarEmpleado, verificarEmpleadoLogistica } from '../helper/auth.js';
const router = express.Router();


// Lista general de existencias
router.get('/', verificarToken, verificarRol(verificarAdmin, verificarEmpleadoLogistica), ctrl.listar);


// Consultar stock por producto y sucursal
router.get('/producto/:productoId/sucursal/:sucursalId', verificarToken, verificarRol(verificarAdmin, verificarEmpleado, verificarAdminSucursal, verificarEmpleadoLogistica), obtenerProductoSucursalValidator, ctrl.obtenerPorProductoSucursal);


// Consultar stock de un producto en todas las sucursales
router.get('/producto/:productoId', verificarToken, verificarRol(verificarAdmin, verificarEmpleado, verificarAdminSucursal, verificarEmpleadoLogistica),obtenerProductoStockValidator, ctrl.obtenerPorProducto);


// Consultar stock de una sucursal
router.get('/sucursal/:sucursalId', verificarToken, verificarRol(verificarAdmin, verificarEmpleado, verificarAdminSucursal, verificarEmpleadoLogistica),obtenerSucursalStockValidator, ctrl.obtenerPorSucursal);


// Obtener stock por ID
router.get('/:id', verificarToken, verificarRol(verificarAdmin, verificarEmpleado, verificarAdminSucursal, verificarEmpleadoLogistica), obtenerIDStockValidator, ctrl.obtener);


// Crear registro de stock
router.post('/', verificarToken, verificarRol(verificarAdmin, verificarAdminSucursal, verificarEmpleado), createStockValidator, ctrl.crear);


// Actualizar stock
router.put('/:id', verificarToken, verificarRol(verificarAdmin, verificarAdminSucursal), obtenerIDStockValidator, updateStockValidator, ctrl.actualizar);


// Incrementar o descontar existencias
router.patch('/:id/cantidad', verificarToken, verificarRol(verificarAdmin, verificarEmpleado, verificarAdminSucursal, verificarEmpleadoLogistica), modificarCantidadStockValidator, ctrl.modificarCantidad);


// Eliminar registro de stock
router.delete('/:id', verificarToken, verificarAdmin, obtenerIDStockValidator, ctrl.eliminar);

export default router;