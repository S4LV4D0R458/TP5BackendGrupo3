import { body, param} from 'express-validator';
import { EstadoVenta } from '../generated/prisma/client.js';
import { validateRequest } from '../middlewares/validateRequest.js';

// Valores que permiten para el estado de una venta
const estadosVenta = Object.values(EstadoVenta);

// Validación para crear una venta
const createVentaValidator = [

    body('numVenta')
    .notEmpty().withMessage("El número de venta es obligatorio")
    .bail()
    .isString().withMessage("El número de venta debe ser un texto")
    .bail()
    .trim()
    .isLength({ max: 150 })
    .withMessage('El númeor de venta no debe superar los 150 carácteres'),

    body('clienteId')
    .notEmpty().withMessage('El cliente es obligatorio')
    .bail()
    .isInt({ gt: 0})
    .withMessage('El ID del cliente deber ser un entero positivo')
    .toInt(),

    body('empleadoId')
        .notEmpty().withMessage('El empleado es obligatorio')
        .bail()
        .isInt({ gt: 0 })
        .withMessage('El ID del empleado debe ser un entero positivo')
        .toInt(),

    body('fecha')
        .optional()
        .isISO8601()
        .withMessage('La fecha de venta no es válida')
        .toDate(),

    body('subtotal')
        .notEmpty().withMessage('El subtotal es obligatorio')
        .bail()
        .isFloat({ min: 0 })
        .withMessage('El subtotal debe ser mayor o igual a 0')
        .toFloat(),

    body('descuento')
        .optional()
        .isFloat({ min: 0 })
        .withMessage('El descuento debe ser mayor o igual a 0')
        .toFloat(),

    body('impuestos')
        .optional()
        .isFloat({ min: 0 })
        .withMessage('Los impuestos deben ser mayores o iguales a 0')
        .toFloat(),

    body('total')
        .notEmpty().withMessage('El total es obligatorio')
        .bail()
        .isFloat({ min: 0 })
        .withMessage('El total debe ser mayor o igual a 0')
        .toFloat(),

    body('estado')
        .optional()
        .isIn(estadosVenta)
        .withMessage('El estado de venta no es válido'),

    body('tipoComprobante')
        .optional()
        .isString()
        .withMessage('El tipo de comprobante debe ser un texto')
        .bail()
        .trim()
        .isLength({ max: 30 })
        .withMessage('El tipo de comprobante no puede superar los 30 caracteres'),

    validateRequest
];

const updateVentaValidator = [
    body('numVenta')
        .optional()
        .isString()
        .withMessage('El número de venta debe ser un texto')
        .bail()
        .trim()
        .notEmpty()
        .withMessage('El número de venta no puede estar vacío')
        .bail()
        .isLength({ max: 150 })
        .withMessage('El número de venta no puede superar los 150 caracteres'),

    body('clienteId')
        .optional()
        .isInt({ gt: 0 })
        .withMessage('El ID del cliente debe ser un entero positivo')
        .toInt(),

    body('empleadoId')
        .optional()
        .isInt({ gt: 0 })
        .withMessage('El ID del empleado debe ser un entero positivo')
        .toInt(),

    body('fecha')
        .optional()
        .isISO8601()
        .withMessage('La fecha de venta no es válida')
        .toDate(),

    body('subtotal')
        .optional()
        .isFloat({ min: 0 })
        .withMessage('El subtotal debe ser mayor o igual a 0')
        .toFloat(),

    body('descuento')
        .optional()
        .isFloat({ min: 0 })
        .withMessage('El descuento debe ser mayor o igual a 0')
        .toFloat(),

    body('impuestos')
        .optional()
        .isFloat({ min: 0 })
        .withMessage('Los impuestos deben ser mayores o iguales a 0')
        .toFloat(),

    body('total')
        .optional()
        .isFloat({ min: 0 })
        .withMessage('El total debe ser mayor o igual a 0')
        .toFloat(),

    body('estado')
        .optional()
        .isIn(estadosVenta)
        .withMessage('El estado de venta no es válido'),

    body('tipoComprobante')
        .optional()
        .isString()
        .withMessage('El tipo de comprobante debe ser un texto')
        .bail()
        .trim()
        .notEmpty()
        .withMessage('El tipo de comprobante no puede estar vacío')
        .bail()
        .isLength({ max: 30 })
        .withMessage('El tipo de comprobante no puede superar los 30 caracteres'),

    // Evitar actualizaciones vacías.
    body().custom((_, { req }) => {
        if (Object.keys(req.body).length === 0) {
            throw new Error('Debe enviar al menos un campo para actualizar');
        }
        return true;
    }),

    validateRequest
];

const obtenerIDVentaValidator = [
    param('id')
        .isInt({gt: 0})
        .withMessage('El ID de venta debe ser un entero positivo'),
        validateRequest
];

const obtenerPorNumeroValidator = [
    param('numVenta')
        .isString()
        .withMessage('El número de venta debe ser un texto')
        .bail()
        .trim()
        .notEmpty()
        .withMessage('El número de venta es obligatorio'),

    validateRequest
];

const obtenerPorClienteValidator = [
    param('clienteID')
        .isInt({ gt: 0})
        .withMessage('El ID del cliente debe ser un entero positivo'),
        
    validateRequest
];

const obtenerPorEmpleadoValidator = [
    param('empleadoID')
        .isInt({gt: 0})
        .withMessage('El ID del empleado debe ser un entero positivo'),

    validateRequest
];

const obtenerPorEstadoValidator = [
    param('estado')
        .isIn(estadosVenta)
        .withMessage('El estado de venta es inválido'),

    validateRequest
];

export {
    createVentaValidator,
    updateVentaValidator,
    obtenerIDVentaValidator,
    obtenerPorNumeroValidator,
    obtenerPorClienteValidator,
    obtenerPorEmpleadoValidator,
    obtenerPorEstadoValidator
}