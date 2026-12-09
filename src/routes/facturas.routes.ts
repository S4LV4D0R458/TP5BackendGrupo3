import express from 'express';
import * as ctrl from '../controllers/factura.controller.js';
import { validarFactura, validarFacturaParcial, obtenerIDValidator, obtenerNumeroValidator, obtenerVentaIDValidator} from '../validators/factura.validator.js';

const router = express.Router();

// Lista general
router.get('/', ctrl.listar);

// Obtener factura por número de comprobante
router.get('/numero/:numeroComprobate', obtenerNumeroValidator, ctrl.obtenerPorNumero);

// Obtener factura asociada a una venta
router.get('/venta/:ventaId', obtenerVentaIDValidator, ctrl.obtenerPorVenta);

// Obtener factura por ID
router.get('/:id', obtenerIDValidator, ctrl.obtener);

// Crear factura
router.post('/:id', validarFactura, ctrl.crear);

// Actualizar factura
router.put('/:id', obtenerIDValidator, validarFacturaParcial, ctrl.actualizar);

// Eliminar factura
router.delete('/:id', obtenerIDValidator, ctrl.eliminar);

export default router;