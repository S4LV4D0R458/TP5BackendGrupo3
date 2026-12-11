
import express from 'express';
import * as ctrl from '../controllers/unidadMedida.controller.js';

import {
    createUnidadMedidaValidator,
    updateUnidadMedidaValidator,
    cambiarEstadoUnidadMedidaValidator,
    obtenerIDUnidadMedidaValidator,
    obtenerNombreUnidadMedidaValidator,
    obtenerAbreviaturaUnidadMedidaValidator
} from '../validators/unidadMedida.validator.js';

const router = express.Router();


// Listar todas las unidades de medida
router.get(
    '/',
    ctrl.listar
);


// Obtener unidad de medida por nombre
router.get(
    '/nombre/:nombre',
    obtenerNombreUnidadMedidaValidator,
    ctrl.obtenerPorNombre
);


// Obtener unidad de medida por abreviatura
router.get(
    '/abreviatura/:abreviatura',
    obtenerAbreviaturaUnidadMedidaValidator,
    ctrl.obtenerPorAbreviatura
);


// Obtener unidad de medida por ID
router.get(
    '/:id',
    obtenerIDUnidadMedidaValidator,
    ctrl.obtener
);


// Crear unidad de medida
router.post(
    '/',
    createUnidadMedidaValidator,
    ctrl.crear
);


// Actualizar unidad de medida
router.patch(
    '/:id',
    obtenerIDUnidadMedidaValidator,
    updateUnidadMedidaValidator,
    ctrl.actualizar
);


// Cambiar estado de unidad de medida
router.patch(
    '/:id/estado',
    cambiarEstadoUnidadMedidaValidator,
    ctrl.cambiarEstado
);


// Eliminar unidad de medida
router.delete(
    '/:id',
    obtenerIDUnidadMedidaValidator,
    ctrl.eliminar
);


export default router;
