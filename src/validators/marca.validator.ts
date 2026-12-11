
import { body, param } from 'express-validator';
import { validateRequest } from '../middlewares/validateRequest.js';

// Validación para crear una marca
const createMarcaValidator = [

    body('nombre')
        .notEmpty()
        .withMessage('El nombre de la marca es obligatorio')
        .bail()
        .isString()
        .withMessage('El nombre de la marca debe ser un texto')
        .bail()
        .trim()
        .isLength({ max: 100 })
        .withMessage('El nombre de la marca no puede superar los 100 caracteres'),

    body('imagen')
        .notEmpty()
        .withMessage('La imagen de la marca es obligatoria')
        .bail()
        .isString()
        .withMessage('La imagen debe ser un texto')
        .bail()
        .trim()
        .isLength({ max: 200 })
        .withMessage('La imagen no puede superar los 200 caracteres'),

    body('descripcion')
        .notEmpty()
        .withMessage('La descripción de la marca es obligatoria')
        .bail()
        .isString()
        .withMessage('La descripción debe ser un texto')
        .bail()
        .trim()
        .isLength({ max: 200 })
        .withMessage('La descripción no puede superar los 200 caracteres'),

    validateRequest
];

// Validación para actualizar una marca
const updateMarcaValidator = [

    body('nombre')
        .optional()
        .isString()
        .withMessage('El nombre de la marca debe ser un texto')
        .bail()
        .trim()
        .notEmpty()
        .withMessage('El nombre de la marca no puede estar vacío')
        .bail()
        .isLength({ max: 100 })
        .withMessage('El nombre de la marca no puede superar los 100 caracteres'),

    body('imagen')
        .optional()
        .isString()
        .withMessage('La imagen debe ser un texto')
        .bail()
        .trim()
        .notEmpty()
        .withMessage('La imagen no puede estar vacía')
        .bail()
        .isLength({ max: 200 })
        .withMessage('La imagen no puede superar los 200 caracteres'),

    body('descripcion')
        .optional()
        .isString()
        .withMessage('La descripción debe ser un texto')
        .bail()
        .trim()
        .notEmpty()
        .withMessage('La descripción no puede estar vacía')
        .bail()
        .isLength({ max: 200 })
        .withMessage('La descripción no puede superar los 200 caracteres'),

    // Evitar actualizaciones vacías
    body().custom((_, { req }) => {
        if (Object.keys(req.body).length === 0) {
            throw new Error('Debe enviar al menos un campo para actualizar');
        }

        return true;
    }),

    validateRequest
];

// Validación para obtener una marca por ID
const obtenerIDMarcaValidator = [
    param('id')
        .isInt({ gt: 0 })
        .withMessage('El ID de la marca debe ser un entero positivo')
        .toInt(),

    validateRequest
];

// Validación para obtener una marca por nombre
const obtenerPorNombreMarcaValidator = [
    param('nombre')
        .isString()
        .withMessage('El nombre de la marca debe ser un texto')
        .bail()
        .trim()
        .notEmpty()
        .withMessage('El nombre de la marca es obligatorio'),

    validateRequest
];

export {
    createMarcaValidator,
    updateMarcaValidator,
    obtenerIDMarcaValidator,
    obtenerPorNombreMarcaValidator
};
