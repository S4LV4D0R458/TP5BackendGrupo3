
import express from 'express';
import * as ctrl from '../controllers/envios.controller.js';

import {
    validarCrearEnvio,
    validarActualizarEnvio,
    obtenerIDValidator,
    obtenerPedidoIDValidator
} from '../validators/envios.validator.js';

const router = express.Router();


// Listar todos los envíos
router.get(
    '/',
    ctrl.listar
);


// Obtener envíos asociados a un pedido
router.get(
    '/pedido/:pedidoId',
    obtenerPedidoIDValidator,
    ctrl.obtenerPorPedido
);


// Obtener un envío por ID
router.get(
    '/:id',
    obtenerIDValidator,
    ctrl.obtener
);


// Crear un envío
router.post(
    '/',
    validarCrearEnvio,
    ctrl.crear
);


// Actualizar un envío
router.put(
    '/:id',
    obtenerIDValidator,
    validarActualizarEnvio,
    ctrl.actualizar
);


// Eliminar un envío
router.delete(
    '/:id',
    obtenerIDValidator,
    ctrl.eliminar
);


export default router;
