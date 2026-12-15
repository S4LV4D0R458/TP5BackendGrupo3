import express from 'express';
import * as ctrl from '../controllers/lote.controller.js';
import { createLoteValidator,updateLoteValidator, obtenerIDLoteValidator, obtenerProductoValidator, obtenerPorNumeroValidator, obtenerProximosAVencerValidator } from '../validators/lote.validator.js';
import { verificarAdmin, verificarToken, verificarRol, verificarAdminSucursal } from '../helper/auth.js';
const router = express.Router();

// Lista general
router.get('/', verificarToken, verificarAdmin, ctrl.listar);

// Rutas que deben declararse antes de /:id

// Obtener proximos a vencer
router.get('/proximos-vencer', verificarToken, verificarRol(verificarAdmin, verificarAdminSucursal), obtenerProximosAVencerValidator, ctrl.obtenerProximosAVencer);

// Lista de productos vencidos
router.get('/vencidos', verificarToken, verificarRol(verificarAdmin, verificarAdminSucursal), ctrl.listarVencidos);

// Lotes asociados a un producto
router.get('/producto/:productoId', verificarToken, verificarRol(verificarAdmin, verificarAdminSucursal), obtenerProductoValidator, ctrl.obtenerPorProducto);

// Obtener lote por producto y número 
router.get('/producto/:productoId/numero/:numeroLote', verificarToken, verificarRol(verificarAdmin, verificarAdminSucursal), obtenerPorNumeroValidator, ctrl.obtenerPorNumero);

// Obtener lote por ID
router.get('/:id', verificarToken, verificarRol(verificarAdmin, verificarAdminSucursal), obtenerIDLoteValidator, ctrl.obtener);

// Crear lote
router.post('/', verificarToken, verificarRol(verificarAdmin, verificarAdminSucursal), createLoteValidator, ctrl.crear);

// Actualizar un lote
router.put('/:id', verificarToken, verificarRol(verificarAdmin, verificarAdminSucursal), obtenerIDLoteValidator, updateLoteValidator, ctrl.actualizar);

// Eliminar un lote (Vencido).
router.delete('/:id', verificarToken, verificarAdmin, obtenerIDLoteValidator, ctrl.eliminar);

export default router;