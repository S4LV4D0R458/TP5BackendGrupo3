import express from 'express';
import * as ctrl from '../controllers/proveedores.controller.js';
import {validarProveedores,  validarActualizacionProveedor, obtenerIDValidator } from "../validators/proveedores.validator.js"
const router = express.Router();

// GET
router.get('/', ctrl.listar);

router.get('/:id', obtenerIDValidator, ctrl.obtener);

router.get('/:id/productos', obtenerIDValidator, ctrl.productosDe);

// POST
router.post('/', validarProveedores, ctrl.crear);

// PATCH
router.patch(
  '/:id',
  obtenerIDValidator,
  validarActualizacionProveedor,
  ctrl.actualizar
);

// DELETE (Soft Delete)
router.delete('/:id', obtenerIDValidator, ctrl.eliminar);
export default router;