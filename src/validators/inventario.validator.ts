
import { body, param } from 'express-validator';
import { EstadoPedido } from '../generated/prisma/client.js';
import { validateRequest } from '../middlewares/validateRequest.js';


// Validar creación de Inventario
const createInventarioValidator = [
    body('sucursalId')
        .notEmpty()
        .withMessage('La sucursal es obligatoria')
        .bail()
        .isInt({ gt: 0 })
        .withMessage('El ID de la sucursal debe ser un entero positivo')
        .toInt(),

    body('estado')
        .notEmpty()
        .withMessage('El estado del inventario es obligatorio')
        .bail()
        .isIn(Object.values(EstadoPedido))
        .withMessage('El estado de inventario no es válido'),

    body('fecha')
        .optional()
        .isISO8601()
        .withMessage('La fecha del inventario debe tener un formato válido')
        .bail()
        .toDate(),

    body('observacion')
        .optional({ values: 'undefined' })
        .custom(value => {
            if (value !== null && typeof value !== 'string') {
                throw new Error('La observación debe ser un texto o null');
            }

            if (typeof value === 'string' && value.length > 200) {
                throw new Error(
                    'La observación no puede superar los 200 caracteres'
                );
            }

            return true;
        }),

    // Verificar que solamente se envíen campos permitidos
    body().custom((_, { req }) => {
        const permitidos = [
            'sucursalId',
            'fecha',
            'estado',
            'observacion'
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


// Validar actualización de Inventario
const updateInventarioValidator = [
    param('id')
        .isInt({ gt: 0 })
        .withMessage('El ID del inventario debe ser un entero positivo')
        .toInt(),

    body('fecha')
        .optional()
        .isISO8601()
        .withMessage('La fecha del inventario debe tener un formato válido')
        .bail()
        .toDate(),

    body('estado')
        .optional()
        .isIn(Object.values(EstadoPedido))
        .withMessage('El estado de inventario no es válido'),

    body('observacion')
        .optional({ values: 'undefined' })
        .custom(value => {
            if (value !== null && typeof value !== 'string') {
                throw new Error('La observación debe ser un texto o null');
            }

            if (typeof value === 'string' && value.length > 200) {
                throw new Error(
                    'La observación no puede superar los 200 caracteres'
                );
            }

            return true;
        }),

    // Evitar actualizaciones vacías y campos no permitidos
    body().custom((_, { req }) => {
        const campos = Object.keys(req.body);

        if (campos.length === 0) {
            throw new Error(
                'Debe enviar al menos un campo para actualizar'
            );
        }

        const permitidos = [
            'fecha',
            'estado',
            'observacion'
        ];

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


// Validar ID de Inventario
const obtenerIDInventarioValidator = [
    param('id')
        .isInt({ gt: 0 })
        .withMessage('El ID del inventario debe ser un entero positivo')
        .toInt(),

    validateRequest
];


// Validar ID de Sucursal
const obtenerSucursalInventarioValidator = [
    param('sucursalId')
        .isInt({ gt: 0 })
        .withMessage('El ID de la sucursal debe ser un entero positivo')
        .toInt(),

    validateRequest
];


// Validar Estado de Inventario
const obtenerEstadoInventarioValidator = [
    param('estado')
        .isIn(Object.values(EstadoPedido))
        .withMessage('El estado de inventario no es válido'),

    validateRequest
];


// Validar actualización del estado del Inventario
const actualizarEstadoInventarioValidator = [
    param('id')
        .isInt({ gt: 0 })
        .withMessage('El ID del inventario debe ser un entero positivo')
        .toInt(),

    body('estado')
        .notEmpty()
        .withMessage('El estado del inventario es obligatorio')
        .bail()
        .isIn(Object.values(EstadoPedido))
        .withMessage('El estado de inventario no es válido'),

    // Evitar campos adicionales
    body().custom((_, { req }) => {
        const permitidos = ['estado'];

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


// Validar ID y Estado de Inventario
const obtenerSucursalEstadoInventarioValidator = [
    param('sucursalId')
        .isInt({ gt: 0 })
        .withMessage('El ID de la sucursal debe ser un entero positivo')
        .toInt(),

    param('estado')
        .isIn(Object.values(EstadoPedido))
        .withMessage('El estado de inventario no es válido'),

    validateRequest
];


export {
    createInventarioValidator,
    updateInventarioValidator,
    obtenerIDInventarioValidator,
    obtenerSucursalInventarioValidator,
    obtenerEstadoInventarioValidator,
    actualizarEstadoInventarioValidator,
    obtenerSucursalEstadoInventarioValidator
};
