
import { body, param } from 'express-validator';
import { validateRequest } from '../middlewares/validateRequest.js';

// Validar creación de Stock
const createStockValidator = [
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

    body('cantidad')
        .optional()
        .isInt({ min: 0 })
        .withMessage('La cantidad debe ser un entero mayor o igual a cero')
        .toInt(),

    body('stockReservado')
        .optional()
        .isInt({ min: 0 })
        .withMessage('El stock reservado debe ser un entero mayor o igual a cero')
        .toInt(),

    // Verificar que las reservas no superen las existencias
    body().custom((_, { req }) => {
        const cantidad = req.body.cantidad ?? 0;
        const reservado = req.body.stockReservado ?? 0;

        if (reservado > cantidad) {
            throw new Error(
                'El stock reservado no puede superar la cantidad física'
            );
        }

        return true;
    }),

    validateRequest
];


// Validar actualización de Stock
const updateStockValidator = [
    body('cantidad')
        .optional()
        .isInt({ min: 0 })
        .withMessage('La cantidad debe ser un entero mayor o igual a cero')
        .toInt(),

    body('stockReservado')
        .optional()
        .isInt({ min: 0 })
        .withMessage('El stock reservado debe ser un entero mayor o igual a cero')
        .toInt(),

    // Evitar actualizaciones vacías
    body().custom((_, { req }) => {
        if (Object.keys(req.body).length === 0) {
            throw new Error(
                'Debe enviar al menos un campo para actualizar'
            );
        }

        const permitidos = ['cantidad', 'stockReservado'];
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


// Validar ID de Stock
const obtenerIDStockValidator = [
    param('id')
        .isInt({ gt: 0 })
        .withMessage('El ID del stock debe ser un entero positivo')
        .toInt(),

    validateRequest
];


// Validar ID del Producto
const obtenerProductoStockValidator = [
    param('productoId')
        .isInt({ gt: 0 })
        .withMessage('El ID del producto debe ser un entero positivo')
        .toInt(),

    validateRequest
];


// Validar ID de Sucursal
const obtenerSucursalStockValidator = [
    param('sucursalId')
        .isInt({ gt: 0 })
        .withMessage('El ID de la sucursal debe ser un entero positivo')
        .toInt(),

    validateRequest
];


// Validar Producto y Sucursal
const obtenerProductoSucursalValidator = [
    param('productoId')
        .isInt({ gt: 0 })
        .withMessage('El ID del producto debe ser un entero positivo')
        .toInt(),

    param('sucursalId')
        .isInt({ gt: 0 })
        .withMessage('El ID de la sucursal debe ser un entero positivo')
        .toInt(),

    validateRequest
];


// Validar modificación de existencias
const modificarCantidadStockValidator = [
    param('id')
        .isInt({ gt: 0 })
        .withMessage('El ID del stock debe ser un entero positivo')
        .toInt(),

    body('cantidad')
        .notEmpty()
        .withMessage('La cantidad es obligatoria')
        .bail()
        .isInt({ gt: 0 })
        .withMessage('La cantidad debe ser un entero positivo')
        .toInt(),

    body('operacion')
        .notEmpty()
        .withMessage('La operación es obligatoria')
        .bail()
        .isIn(['incrementar', 'descontar'])
        .withMessage('La operación debe ser incrementar o descontar'),

    validateRequest
];


export {
    createStockValidator,
    updateStockValidator,
    obtenerIDStockValidator,
    obtenerProductoStockValidator,
    obtenerSucursalStockValidator,
    obtenerProductoSucursalValidator,
    modificarCantidadStockValidator
};
