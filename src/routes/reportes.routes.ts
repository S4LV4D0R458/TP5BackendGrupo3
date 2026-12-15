import express from 'express';
import * as ctrl from '../controllers/reportes.controller.js';
import { validarReportes } from '../validators/reportes.validator.js';

const router = express.Router();

// Un software real de distribución, se destaca públicamente los productos más vendidos en los productos
router.get('/productos-mas-vendidos', validarReportes, ctrl.productosMasVendidos);

export default router;
