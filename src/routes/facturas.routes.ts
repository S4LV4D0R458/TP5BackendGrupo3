import express from 'express';
import * as ctrl from '../controllers/factura.controller.js';
import { validarFactura, validarFacturaParcial, obtenerIDValidator, obtenerNumeroValidator, obtenerVentaIDValidator} from '../validators/factura.validator.js';
import { verificarAdmin, verificarEmpleado, verificarRol, verificarToken, verificarUser} from '../helper/auth.js';
const router = express.Router();

// Lista general
router.get('/', verificarToken, verificarAdmin, ctrl.listar);

// Obtener factura por número de comprobante
router.get('/numero/:numeroComprobante', verificarToken, verificarRol(verificarAdmin, verificarEmpleado), obtenerNumeroValidator, ctrl.obtenerPorNumero);

// Obtener factura asociada a una venta
router.get('/venta/:ventaId', verificarToken, verificarRol(verificarAdmin, verificarEmpleado), obtenerVentaIDValidator, ctrl.obtenerPorVenta);

// Obtener factura por ID
router.get('/:id', verificarToken, verificarRol(verificarAdmin, verificarEmpleado), obtenerIDValidator, ctrl.obtener);

// Crear factura
router.post('/', verificarToken, verificarRol(verificarAdmin, verificarEmpleado), validarFactura, ctrl.crear);

// Actualizar factura
router.put('/:id', verificarToken, verificarRol(verificarAdmin, verificarEmpleado), obtenerIDValidator, validarFacturaParcial, ctrl.actualizar);

// Eliminar factura
router.delete('/:id', verificarToken, verificarAdmin, obtenerIDValidator, ctrl.eliminar);

export default router;