
import { body, param } from 'express-validator';
import { EstadoPedido } from '../generated/prisma/client.js';
import { validateRequest } from '../middlewares/validateRequest.js';


// Estados permitidos para un reembolso
const estadosValidos = Object.values(EstadoPedido);


// Validar creación de Reembolso
const createReembolsoValidator = [

    body('ventaId')
        .notEmpty()
        .withMessage('La venta es obligatoria')
        .bail()
        .isInt({ gt: 0 })
        .withMessage('El ID de la venta debe ser un entero positivo')
        .toInt(),

    body('clienteId')
        .notEmpty()
        .withMessage('El cliente es obligatorio')
        .bail()
        .isInt({ gt: 0 })
        .withMessage('El ID del cliente debe ser un entero positivo')
        .toInt(),

    body('motivo')
        .notEmpty()
        .withMessage('El motivo del reembolso es obligatorio')
        .bail()
        .isString()
        .withMessage('El motivo debe ser un texto')
        .bail()
        .trim()
        .isLength({ min: 1, max: 200 })
        .withMessage('El motivo debe contener entre 1 y 200 caracteres'),

    body('estado')
        .optional()
        .isIn(estadosValidos)
        .withMessage('El estado del reembolso no es válido'),

    // Evitar campos no permitidos
    body().custom((_, { req }) => {

        const permitidos = [
            'ventaId',
            'clienteId',
            'motivo',
            'estado'
        ];

        const camposInvalidos = Object.keys(req.body).filter(
            campo => !permitidos.includes(campo)
        );

        if (camposInvalidos.length > 0) {
            throw new Error(
                `Campos no permitidos: ${camposInvalidos.join(', ')}`
            );
        }

        return true;
    }),

    validateRequest
];


// Validar actualización de Reembolso
const updateReembolsoValidator = [

    body('motivo')
        .optional()
        .isString()
        .withMessage('El motivo debe ser un texto')
        .bail()
        .trim()
        .isLength({ min: 1, max: 200 })
        .withMessage('El motivo debe contener entre 1 y 200 caracteres'),

    body('estado')
        .optional()
        .isIn(estadosValidos)
        .withMessage('El estado del reembolso no es válido'),

    // Evitar actualizaciones vacías y campos no permitidos
    body().custom((_, { req }) => {

        const permitidos = ['motivo', 'estado'];

        const campos = Object.keys(req.body);

        if (campos.length === 0) {
            throw new Error(
                'Debe enviar al menos un campo para actualizar'
            );
        }

        const camposInvalidos = campos.filter(
            campo => !permitidos.includes(campo)
        );

        if (camposInvalidos.length > 0) {
            throw new Error(
                `Campos no permitidos: ${camposInvalidos.join(', ')}`
            );
        }

        return true;
    }),

    validateRequest
];


// Validar cambio de Estado del Reembolso
const cambiarEstadoReembolsoValidator = [

    param('id')
        .isInt({ gt: 0 })
        .withMessage('El ID del reembolso debe ser un entero positivo')
        .toInt(),

    body('estado')
        .notEmpty()
        .withMessage('El estado es obligatorio')
        .bail()
        .isIn(estadosValidos)
        .withMessage('El estado del reembolso no es válido'),

    // Evitar campos adicionales
    body().custom((_, { req }) => {

        const campos = Object.keys(req.body);

        const camposInvalidos = campos.filter(
            campo => campo !== 'estado'
        );

        if (camposInvalidos.length > 0) {
            throw new Error(
                `Campos no permitidos: ${camposInvalidos.join(', ')}`
            );
        }

        return true;
    }),

    validateRequest
];


// Validar ID de Reembolso
const obtenerIDReembolsoValidator = [

    param('id')
        .isInt({ gt: 0 })
        .withMessage('El ID del reembolso debe ser un entero positivo')
        .toInt(),

    validateRequest
];


// Validar ID de Venta
const obtenerVentaReembolsoValidator = [

    param('ventaId')
        .isInt({ gt: 0 })
        .withMessage('El ID de la venta debe ser un entero positivo')
        .toInt(),

    validateRequest
];


// Validar ID de Cliente
const obtenerClienteReembolsoValidator = [

    param('clienteId')
        .isInt({ gt: 0 })
        .withMessage('El ID del cliente debe ser un entero positivo')
        .toInt(),

    validateRequest
];


// Validar Venta y Cliente
const obtenerVentaClienteReembolsoValidator = [

    param('ventaId')
        .isInt({ gt: 0 })
        .withMessage('El ID de la venta debe ser un entero positivo')
        .toInt(),

    param('clienteId')
        .isInt({ gt: 0 })
        .withMessage('El ID del cliente debe ser un entero positivo')
        .toInt(),

    validateRequest
];


export {
    createReembolsoValidator,
    updateReembolsoValidator,
    cambiarEstadoReembolsoValidator,
    obtenerIDReembolsoValidator,
    obtenerVentaReembolsoValidator,
    obtenerClienteReembolsoValidator,
    obtenerVentaClienteReembolsoValidator
};
