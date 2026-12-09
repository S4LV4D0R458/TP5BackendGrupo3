import { body, param, query } from 'express-validator';
import {validateRequest} from '../middlewares/validateRequest.js';

// Validar creación de lote
const createLoteValidator = [
    body('productoId')
        .notEmpty()
        .withMessage('El producto es obligatorio')
        .bail()
        .isInt({ gt: 0 })
        .withMessage('El ID del producto debe ser un entero positivo')
        .toInt(),

    body('numeroLote')
        .notEmpty()
        .withMessage('El número de lote es obligatorio')
        .bail()
        .isString()
        .withMessage('El número de lote debe ser un texto')
        .bail()
        .trim()
        .notEmpty()
        .withMessage('El número de lote no puede estar vacío')
        .bail()
        .isLength({ max: 50 })
        .withMessage('El número de lote no puede superar los 50 caracteres'),

    body('fechaFabricado')
        .notEmpty()
        .withMessage('La fecha de fabricación es obligatoria')
        .bail()
        .isISO8601({ strict: true })
        .withMessage('La fecha de fabricación no es válida')
        .toDate(),

    body('fechaVencimiento')
        .notEmpty()
        .withMessage('La fecha de vencimiento es obligatoria')
        .bail()
        .isISO8601({ strict: true })
        .withMessage('La fecha de vencimiento no es válida')
        .toDate(),

    body('cantidad')
        .notEmpty()
        .withMessage('La cantidad es obligatoria')
        .bail()
        .isInt({ gt: 0 })
        .withMessage('La cantidad debe ser un entero positivo')
        .toInt(),

    // Validar que el vencimiento no sea anterior a la fabricación.
    body().custom((_, { req }) => {
        const fechaFabricado = new Date(req.body.fechaFabricado);
        const fechaVencimiento = new Date(req.body.fechaVencimiento);

        if (
            Number.isNaN(fechaFabricado.getTime()) ||
            Number.isNaN(fechaVencimiento.getTime())
        ) {
            return true;
        }

        if (fechaVencimiento < fechaFabricado) {
            throw new Error(
                'La fecha de vencimiento no puede ser anterior a la fecha de fabricación'
            );
        }

        return true;
    }),

    validateRequest
];

const updateLoteValidator = [
    body('productoId')
        .optional()
        .isInt({ gt: 0 })
        .withMessage('El ID del producto debe ser un entero positivo')
        .toInt(),

    body('numeroLote')
        .optional()
        .isString()
        .withMessage('El número de lote debe ser un texto')
        .bail()
        .trim()
        .notEmpty()
        .withMessage('El número de lote no puede estar vacío')
        .bail()
        .isLength({ max: 50 })
        .withMessage('El número de lote no puede superar los 50 caracteres'),

    body('fechaFabricado')
        .optional()
        .isISO8601({ strict: true })
        .withMessage('La fecha de fabricación no es válida')
        .toDate(),

    body('fechaVencimiento')
        .optional()
        .isISO8601({ strict: true })
        .withMessage('La fecha de vencimiento no es válida')
        .toDate(),

    body('cantidad')
        .optional()
        .isInt({ gt: 0 })
        .withMessage('La cantidad debe ser un entero positivo')
        .toInt(),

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

// Validar ID de lote
const obtenerIDLoteValidator = [
    param('id')
        .isInt({ gt: 0})
        .withMessage('El ID del lote debe ser un entero positivo')
        .toInt(),

    validateRequest
];

// Validar ID del producto
const obtenerProductoValidator = [
    param('productoId')
        .isInt({ gt: 0})
        .withMessage('El ID del producto debe ser un entero positivo')
        .toInt(),

    validateRequest
];

// Validar por número de lote y producto
const obtenerPorNumeroValidator = [
      param('productoId')
        .isInt({ gt: 0 })
        .withMessage('El ID del producto debe ser un entero positivo')
        .toInt(),

    param('numeroLote')
        .isString()
        .withMessage('El número de lote debe ser un texto')
        .bail()
        .trim()
        .notEmpty()
        .withMessage('El número de lote es obligatorio')
        .bail()
        .isLength({ max: 50 })
        .withMessage('El número de lote no puede superar los 50 caracteres'),

    validateRequest  
];

// Validar lotes próximos a vencer
const obtenerProximosAVencerValidator = [
    query('dias')
        .optional()
        .isInt({ min: 0})
        .withMessage('Los días deben ser un entero mayor o igual a cero')
        .toInt(),

    validateRequest
];

export {
    createLoteValidator,
    updateLoteValidator,
    obtenerIDLoteValidator,
    obtenerProductoValidator,
    obtenerPorNumeroValidator,
    obtenerProximosAVencerValidator
}