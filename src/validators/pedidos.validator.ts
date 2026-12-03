import { body, param } from 'express-validator';
import { validateRequest } from '../middlewares/validateRequest.js';

const ESTADOS = [
  'pendiente',
  'enviado',
  'entregado',
  'cancelado'
]

export const validarCrearPedido = [
  body('cliente_id').isInt({ min: 1 }).withMessage('El ID del cliente debe ser positivo'),
  body('empleado_id').isInt({ min: 1 }).withMessage('El ID del empleado debe ser positivo'),
  body('compania_envio_id').isInt({ min: 1 }).withMessage('El ID de la compañía debe ser positivo'),
  body('fecha_entrega').isInt({ min: 1 }).withMessage('La fecha de entrega debe ser un timestamp válido'),
  body('direccion_entrega').trim().notEmpty().withMessage('La dirección de entrega es obligatoria'),
  body('observaciones').optional().isString().withMessage('Las observaciones deben ser un texto válido'),
  body('costo_envio').optional().isFloat({ min: 0 }).withMessage('El costo de envío debe ser un número no negativo'),
  body('items').isArray({ min: 1 }).withMessage('items debe contener al menos un producto'),
  body('items.*.producto_id').isInt({ min: 1 }).withMessage('El ID del producto debe ser positivo'),
  body('items.*.cantidad').isInt({ min: 1 }).withMessage('La cantidad debe ser un entero mayor a 0'),
  body('items.*.descuento').optional().isFloat({ min: 0, max: 1 }).withMessage('El descuento debe estar entre 0 y 1'),
  
  body('items')
  .custom((items) => {
    if (!Array.isArray(items)) return true;

     const productos = items.map(
        (item: { producto_id?: number }) => item?.producto_id,
      );

      if (new Set(productos).size !== productos.length) {
        throw new Error('No se permiten productos duplicados en un pedido');
      }

      return true;
    }),
  validateRequest
];

export const validarActualizarEstadoPedido = [
  body('estado')
    .notEmpty()
    .withMessage('El estado es obligatorio')
    .bail()
    .isIn(ESTADOS)
    .withMessage(`El estado debe ser uno de los siguientes: ${ESTADOS.join(', ')}`),
  validateRequest
];

export const obtenerIDValidator = [
  param('id')
    .isInt({ gt: 0 }).withMessage('El ID en la URL debe ser un número entero válido'),
  validateRequest
];

export const obtenerPedidoIDValidator = [
  param('pedidoId')
    .isInt({ gt: 0 }).withMessage('El ID del pedido debe ser un entero positivo'),
  validateRequest
];