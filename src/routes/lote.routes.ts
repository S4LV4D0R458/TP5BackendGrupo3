import express from 'express';
import * as ctrl from '../controllers/lote.controller.js';
import {
    createLoteValidator,
    updateLoteValidator,
    obtenerIDLoteValidator,
    obtenerProductoValidator,
    obtenerPorNumeroValidator,
    obtenerProximosAVencerValidator
} from '../validators/lote.validator.js';

const router = express.Router();

// Lista general
router.get('/', ctrl.listar);

// Rutas que deben declararse antes de /:id

// Obtener proximos a vencer
router.get('/proximos-vencer', obtenerProximosAVencerValidator, ctrl.obtenerProximosAVencer);

// Lista de productos vencidos
router.get('/vencidos', ctrl.listarVencidos);

// Lotes asociados a un producto
router.get('/producto/:productoId', obtenerProductoValidator, ctrl.obtenerPorProducto);

// Obtener lote por producto y número 
router.get('/producto/:productoId/numero/:numeroLote', obtenerPorNumeroValidator, ctrl.obtenerPorNumero);

// Obtener lote por ID
router.get('/:id', obtenerIDLoteValidator, ctrl.obtener);

// Crear lote
router.post('/', createLoteValidator, ctrl.crear);

// Actualizar un lote
router.put('/:id', obtenerIDLoteValidator, updateLoteValidator, ctrl.actualizar);

// Eliminar un lote (Vencido).
router.delete('/:id', obtenerIDLoteValidator, ctrl.eliminar);

export default router;