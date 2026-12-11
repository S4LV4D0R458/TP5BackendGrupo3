
import { body, param } from 'express-validator';
import { validateRequest } from '../middlewares/validateRequest.js';

// Validación para crear un detalle de pedido.
const createDetallePedidoValidator = [

    body('pedidoId')
        .notEmpty().withMessage('El pedido del detalle es obligatorio')
        .bail()
        .isInt({ gt: 0 })
        .withMessage('El ID del pedido debe ser un entero positivo')
        .toInt(),

    body('productoId')
        .notEmpty().withMessage('El producto del detalle es obligatorio')
        .bail()
        .isInt({ gt: 0 })
        .withMessage('El ID del producto debe ser un entero positivo')
        .toInt(),

    body('cantidad')
        .notEmpty().withMessage('La cantidad del producto es obligatoria')
        .bail()
        .isInt({ gt: 0 })
        .withMessage('La cantidad debe ser un entero mayor a cero')
        .toInt(),

    body('precioCU')
        .notEmpty().withMessage('El precio unitario es obligatorio')
        .bail()
        .isFloat({
            min: 0,
            max: 99999999.99
        })
        .withMessage('El precio unitario debe ser un número entre 0 y 99999999.99')
        .bail()
        .custom((valor) => {
            if (!/^\d+(\.\d{1,2})?$/.test(String(valor))) {
                throw new Error(
                    'El precio unitario admite como máximo dos decimales'
                );
            }

            return true;
        })
        .toFloat(),

    body('descuento')
        .optional()
        .isFloat({
            min: 0,
            max: 1
        })
        .withMessage('El descuento debe ser un número entre 0 y 1')
        .bail()
        .custom((valor) => {
            if (!/^\d+(\.\d{1,4})?$/.test(String(valor))) {
                throw new Error(
                    'El descuento admite como máximo cuatro decimales'
                );
            }

            return true;
        })
        .toFloat(),

    body('porcentajeIVA')
        .optional()
        .isFloat({
            min: 0,
            max: 100
        })
        .withMessage('El porcentaje de IVA debe ser un número entre 0 y 100')
        .bail()
        .custom((valor) => {
            if (!/^\d+(\.\d{1,2})?$/.test(String(valor))) {
                throw new Error(
                    'El porcentaje de IVA admite como máximo dos decimales'
                );
            }

            return true;
        })
        .toFloat(),

    validateRequest
];

// Validación para actualizar un detalle de pedido.
const updateDetallePedidoValidator = [

    body('cantidad')
        .optional()
        .isInt({ gt: 0 })
        .withMessage('La cantidad debe ser un entero mayor a cero')
        .toInt(),

    body('precioCU')
        .optional()
        .isFloat({
            min: 0,
            max: 99999999.99
        })
        .withMessage('El precio unitario debe ser un número entre 0 y 99999999.99')
        .bail()
        .custom((valor) => {
            if (!/^\d+(\.\d{1,2})?$/.test(String(valor))) {
                throw new Error(
                    'El precio unitario admite como máximo dos decimales'
                );
            }

            return true;
        })
        .toFloat(),

    body('descuento')
        .optional()
        .isFloat({
            min: 0,
            max: 1
        })
        .withMessage('El descuento debe ser un número entre 0 y 1')
        .bail()
        .custom((valor) => {
            if (!/^\d+(\.\d{1,4})?$/.test(String(valor))) {
                throw new Error(
                    'El descuento admite como máximo cuatro decimales'
                );
            }

            return true;
        })
        .toFloat(),

    body('porcentajeIVA')
        .optional()
        .isFloat({
            min: 0,
            max: 100
        })
        .withMessage('El porcentaje de IVA debe ser un número entre 0 y 100')
        .bail()
        .custom((valor) => {
            if (!/^\d+(\.\d{1,2})?$/.test(String(valor))) {
                throw new Error(
                    'El porcentaje de IVA admite como máximo dos decimales'
                );
            }

            return true;
        })
        .toFloat(),

    // Evitar actualizaciones vacías.
    body().custom((_, { req }) => {
        if (Object.keys(req.body).length === 0) {
            throw new Error(
                'Debe enviar al menos un campo para actualizar'
            );
        }

        return true;
    }),

    validateRequest
];

// Validación de los identificadores de un detalle de pedido.
const obtenerIDDetallePedidoValidator = [

    param('pedidoId')
        .isInt({ gt: 0 })
        .withMessage('El ID del pedido debe ser un entero positivo')
        .toInt(),

    param('productoId')
        .isInt({ gt: 0 })
        .withMessage('El ID del producto debe ser un entero positivo')
        .toInt(),

    validateRequest
];

// Validación para obtener detalles por pedido.
const obtenerPorPedidoValidator = [

    param('pedidoId')
        .isInt({ gt: 0 })
        .withMessage('El ID del pedido debe ser un entero positivo')
        .toInt(),

    validateRequest
];

// Validación para obtener detalles por producto.
const obtenerPorProductoValidator = [

    param('productoId')
        .isInt({ gt: 0 })
        .withMessage('El ID del producto debe ser un entero positivo')
        .toInt(),

    validateRequest
];

// Validación para eliminar todos los detalles de un pedido.
const eliminarPorPedidoValidator = [

    param('pedidoId')
        .isInt({ gt: 0 })
        .withMessage('El ID del pedido debe ser un entero positivo')
        .toInt(),

    validateRequest
];

export {
    createDetallePedidoValidator,
    updateDetallePedidoValidator,
    obtenerIDDetallePedidoValidator,
    obtenerPorPedidoValidator,
    obtenerPorProductoValidator,
    eliminarPorPedidoValidator
};
