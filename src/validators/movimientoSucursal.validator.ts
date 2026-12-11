
import { body, param } from 'express-validator';

import {
    tipoMovimiento,
    EstadoSucursal
} from '../generated/prisma/client.js';

import { validateRequest } from '../middlewares/validateRequest.js';


// Validar creación de MovimientoSucursal
const createMovimientoSucursalValidator = [

    body('productoId')
        .notEmpty()
        .withMessage('El producto es obligatorio')
        .bail()
        .isInt({ gt: 0 })
        .withMessage('El ID del producto debe ser un entero positivo')
        .toInt(),

    body('sucursalId')
        .notEmpty()
        .withMessage('La sucursal es obligatoria')
        .bail()
        .isInt({ gt: 0 })
        .withMessage('El ID de la sucursal debe ser un entero positivo')
        .toInt(),

    body('pedidoId')
        .optional({ values: 'undefined' })
        .custom(value => {
            if (value !== null && (!Number.isInteger(value) || value <= 0)) {
                throw new Error(
                    'El ID del pedido debe ser un entero positivo o null'
                );
            }

            return true;
        }),

    body('tipo')
        .optional()
        .isIn(Object.values(tipoMovimiento))
        .withMessage('El tipo de movimiento no es válido'),

    body('cantidad')
        .optional()
        .isInt({ min: 0 })
        .withMessage('La cantidad debe ser un entero mayor o igual a cero')
        .toInt(),

    body('motivo')
        .optional({ values: 'undefined' })
        .custom(value => {
            if (value !== null && typeof value !== 'string') {
                throw new Error('El motivo debe ser un texto o null');
            }

            if (typeof value === 'string' && value.length > 200) {
                throw new Error(
                    'El motivo no puede superar los 200 caracteres'
                );
            }

            return true;
        }),

    body('total')
        .notEmpty()
        .withMessage('El total de sucursales recorridas es obligatorio')
        .bail()
        .isInt({ min: 0 })
        .withMessage(
            'El total de sucursales recorridas debe ser un entero mayor o igual a cero'
        )
        .toInt(),

    body('estado')
        .optional()
        .isIn(Object.values(EstadoSucursal))
        .withMessage('El estado de sucursal no es válido'),

    // Verificar campos permitidos
    body().custom((_, { req }) => {
        const permitidos = [
            'productoId',
            'sucursalId',
            'pedidoId',
            'tipo',
            'cantidad',
            'motivo',
            'total',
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


// Validar actualización de MovimientoSucursal
const updateMovimientoSucursalValidator = [

    param('id')
        .isInt({ gt: 0 })
        .withMessage('El ID del movimiento debe ser un entero positivo')
        .toInt(),

    body('productoId')
        .optional()
        .isInt({ gt: 0 })
        .withMessage('El ID del producto debe ser un entero positivo')
        .toInt(),

    body('sucursalId')
        .optional()
        .isInt({ gt: 0 })
        .withMessage('El ID de la sucursal debe ser un entero positivo')
        .toInt(),

    body('pedidoId')
        .optional({ values: 'undefined' })
        .custom(value => {
            if (value !== null && (!Number.isInteger(value) || value <= 0)) {
                throw new Error(
                    'El ID del pedido debe ser un entero positivo o null'
                );
            }

            return true;
        }),

    body('tipo')
        .optional()
        .isIn(Object.values(tipoMovimiento))
        .withMessage('El tipo de movimiento no es válido'),

    body('cantidad')
        .optional()
        .isInt({ min: 0 })
        .withMessage('La cantidad debe ser un entero mayor o igual a cero')
        .toInt(),

    body('motivo')
        .optional({ values: 'undefined' })
        .custom(value => {
            if (value !== null && typeof value !== 'string') {
                throw new Error('El motivo debe ser un texto o null');
            }

            if (typeof value === 'string' && value.length > 200) {
                throw new Error(
                    'El motivo no puede superar los 200 caracteres'
                );
            }

            return true;
        }),

    body('total')
        .optional()
        .isInt({ min: 0 })
        .withMessage(
            'El total de sucursales recorridas debe ser un entero mayor o igual a cero'
        )
        .toInt(),

    body('estado')
        .optional()
        .isIn(Object.values(EstadoSucursal))
        .withMessage('El estado de sucursal no es válido'),

    // Evitar actualizaciones vacías y campos no permitidos
    body().custom((_, { req }) => {
        const campos = Object.keys(req.body);

        if (campos.length === 0) {
            throw new Error(
                'Debe enviar al menos un campo para actualizar'
            );
        }

        const permitidos = [
            'productoId',
            'sucursalId',
            'pedidoId',
            'tipo',
            'cantidad',
            'motivo',
            'total',
            'estado'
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


// Validar ID de MovimientoSucursal
const obtenerIDMovimientoSucursalValidator = [
    param('id')
        .isInt({ gt: 0 })
        .withMessage('El ID del movimiento debe ser un entero positivo')
        .toInt(),

    validateRequest
];


// Validar ID de Producto
const obtenerProductoMovimientoSucursalValidator = [
    param('productoId')
        .isInt({ gt: 0 })
        .withMessage('El ID del producto debe ser un entero positivo')
        .toInt(),

    validateRequest
];


// Validar ID de Sucursal
const obtenerSucursalMovimientoSucursalValidator = [
    param('sucursalId')
        .isInt({ gt: 0 })
        .withMessage('El ID de la sucursal debe ser un entero positivo')
        .toInt(),

    validateRequest
];


// Validar ID de Pedido
const obtenerPedidoMovimientoSucursalValidator = [
    param('pedidoId')
        .isInt({ gt: 0 })
        .withMessage('El ID del pedido debe ser un entero positivo')
        .toInt(),

    validateRequest
];


// Validar Tipo de Movimiento
const obtenerTipoMovimientoSucursalValidator = [
    param('tipo')
        .isIn(Object.values(tipoMovimiento))
        .withMessage('El tipo de movimiento no es válido'),

    validateRequest
];


// Validar Estado de MovimientoSucursal
const obtenerEstadoMovimientoSucursalValidator = [
    param('estado')
        .isIn(Object.values(EstadoSucursal))
        .withMessage('El estado de sucursal no es válido'),

    validateRequest
];


// Validar actualización del estado
const actualizarEstadoMovimientoSucursalValidator = [
    param('id')
        .isInt({ gt: 0 })
        .withMessage('El ID del movimiento debe ser un entero positivo')
        .toInt(),

    body('estado')
        .notEmpty()
        .withMessage('El estado del movimiento es obligatorio')
        .bail()
        .isIn(Object.values(EstadoSucursal))
        .withMessage('El estado de sucursal no es válido'),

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


export {
    createMovimientoSucursalValidator,
    updateMovimientoSucursalValidator,
    obtenerIDMovimientoSucursalValidator,
    obtenerProductoMovimientoSucursalValidator,
    obtenerSucursalMovimientoSucursalValidator,
    obtenerPedidoMovimientoSucursalValidator,
    obtenerTipoMovimientoSucursalValidator,
    obtenerEstadoMovimientoSucursalValidator,
    actualizarEstadoMovimientoSucursalValidator
};
