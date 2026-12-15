
import express from 'express';
import * as ctrl from '../controllers/unidadMedida.controller.js';
import { createUnidadMedidaValidator, updateUnidadMedidaValidator, cambiarEstadoUnidadMedidaValidator, obtenerIDUnidadMedidaValidator, obtenerNombreUnidadMedidaValidator, obtenerAbreviaturaUnidadMedidaValidator } from '../validators/unidadMedida.validator.js';
import { verificarAdmin, verificarToken, verificarAdminSucursal, verificarEmpleado, verificarRol } from '../helper/auth.js';
const router = express.Router();


// Listar todas las unidades de medida.
router.get('/', verificarToken, verificarRol(verificarAdmin, verificarEmpleado, verificarAdminSucursal), ctrl.listar);

// Obtener unidad de medida por nombre.
router.get('/nombre/:nombre', verificarToken, verificarRol(verificarAdmin, verificarEmpleado, verificarAdminSucursal), obtenerNombreUnidadMedidaValidator, ctrl.obtenerPorNombre);

// Obtener unidad de medida por abreviatura.
router.get('/abreviatura/:abreviatura', verificarToken, verificarRol(verificarAdmin, verificarEmpleado, verificarAdminSucursal), obtenerAbreviaturaUnidadMedidaValidator, ctrl.obtenerPorAbreviatura);

// Obtener unidad de medida por ID.
router.get('/:id', verificarToken, verificarRol(verificarAdmin, verificarEmpleado, verificarAdminSucursal), obtenerIDUnidadMedidaValidator, ctrl.obtener);

// Crear unidad de medida.
router.post('/', verificarToken, verificarAdmin, createUnidadMedidaValidator, ctrl.crear);

// Actualizar unidad de medida.
router.patch('/:id', verificarToken, verificarAdmin, obtenerIDUnidadMedidaValidator, updateUnidadMedidaValidator, ctrl.actualizar);

// Cambiar estado de unidad de medida.
router.patch('/:id/estado', verificarToken, verificarAdmin, cambiarEstadoUnidadMedidaValidator, ctrl.cambiarEstado);

// Eliminar unidad de medida.
router.delete('/:id', verificarToken, verificarAdmin, obtenerIDUnidadMedidaValidator, ctrl.eliminar);

export default router;