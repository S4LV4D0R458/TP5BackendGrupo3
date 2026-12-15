
import express from 'express';
import * as ctrl from '../controllers/envios.controller.js';
import { validarCrearEnvio, validarActualizarEnvio, obtenerIDValidator, obtenerPedidoIDValidator } from '../validators/envios.validator.js';
import { verificarAdmin, verificarToken, verificarEmpleadoLogistica, verificarRol } from '../helper/auth.js';
const router = express.Router();


// Listar todos los envíos
router.get('/', verificarToken, verificarRol(verificarAdmin, verificarEmpleadoLogistica), ctrl.listar);

// Obtener envíos asociados a un pedido
router.get('/pedido/:pedidoId', verificarToken, verificarRol(verificarAdmin, verificarEmpleadoLogistica), obtenerPedidoIDValidator, ctrl.obtenerPorPedido);

// Obtener un envío por ID
router.get('/:id', verificarToken, verificarRol(verificarAdmin, verificarEmpleadoLogistica), obtenerIDValidator, ctrl.obtener);

// Crear un envío
router.post('/', verificarToken, verificarRol(verificarAdmin, verificarEmpleadoLogistica),validarCrearEnvio, ctrl.crear);


// Actualizar un envío
router.put('/:id', verificarToken,verificarRol(verificarAdmin, verificarEmpleadoLogistica), obtenerIDValidator, validarActualizarEnvio, ctrl.actualizar);


// Eliminar un envío
router.delete('/:id', verificarToken, verificarAdmin, obtenerIDValidator, ctrl.eliminar);


export default router;