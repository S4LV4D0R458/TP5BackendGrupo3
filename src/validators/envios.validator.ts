
import { body, param } from 'express-validator';
import { EstadoPedido } from '../generated/prisma/client.js';
import { validateRequest } from '../middlewares/validateRequest.js';

// Validación para crear un envío.
export const validarCrearEnvio = [
  body('pedidoId')
    .isInt({ min: 1 })
    .withMessage('El ID del pedido debe ser un entero positivo'),

  body('companiaEnvioId')
    .isInt({ min: 1 })
    .withMessage('El ID de la compañía de envío debe ser un entero positivo'),

  body('estado')
    .optional()
    .isIn(Object.values(EstadoPedido))
    .withMessage('El estado del envío no es válido'),

  validateRequest
];

// Validación para actualizar un envío.
export const validarActualizarEnvio = [
  body('pedidoId')
    .isInt({ min: 1 })
    .withMessage('El ID del pedido debe ser un entero positivo'),

  body('companiaEnvioId')
    .isInt({ min: 1 })
    .withMessage('El ID de la compañía de envío debe ser un entero positivo'),

  body('estado')
    .optional()
    .isIn(Object.values(EstadoPedido))
    .withMessage('El estado del envío no es válido'),

  validateRequest
];

// Validación del ID del envío en la URL.
export const obtenerIDValidator = [
  param('id')
    .isInt({ gt: 0 })
    .withMessage('El ID del envío debe ser un número entero positivo'),

  validateRequest
];

// Validación del ID del pedido en la URL.
export const obtenerPedidoIDValidator = [
  param('pedidoId')
    .isInt({ gt: 0 })
    .withMessage('El ID del pedido debe ser un entero positivo'),

  validateRequest
];
