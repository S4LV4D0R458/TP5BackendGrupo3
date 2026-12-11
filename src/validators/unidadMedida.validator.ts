
import { body, param } from 'express-validator';
import { validateRequest } from '../middlewares/validateRequest.js';


// Validar creación de Unidad de Medida
const createUnidadMedidaValidator = [

    body('nombre')
        .notEmpty()
        .withMessage('El nombre de la unidad de medida es obligatorio')
        .bail()
        .isString()
        .withMessage('El nombre debe ser un texto')
        .bail()
        .trim()
        .isLength({ min: 1, max: 100 })
        .withMessage('El nombre debe contener entre 1 y 100 caracteres'),

    body('abreviatura')
        .notEmpty()
        .withMessage('La abreviatura es obligatoria')
        .bail()
        .isString()
        .withMessage('La abreviatura debe ser un texto')
        .bail()
        .trim()
        .isLength({ min: 1, max: 20 })
        .withMessage('La abreviatura debe contener entre 1 y 20 caracteres')
        .bail()
        .toUpperCase(),

    body('descripcion')
        .optional({ nullable: true })
        .isString()
        .withMessage('La descripción debe ser un texto')
        .bail()
        .trim()
        .isLength({ max: 250 })
        .withMessage('La descripción no puede superar los 250 caracteres'),

    body('activo')
        .optional()
        .isBoolean()
        .withMessage('El estado debe ser un valor booleano')
        .toBoolean(),

    // Evitar campos no permitidos
    body().custom((_, { req }) => {

        const permitidos = [
            'nombre',
            'abreviatura',
            'descripcion',
            'activo'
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


// Validar actualización de Unidad de Medida
const updateUnidadMedidaValidator = [

    body('nombre')
        .optional()
        .isString()
        .withMessage('El nombre debe ser un texto')
        .bail()
        .trim()
        .isLength({ min: 1, max: 100 })
        .withMessage('El nombre debe contener entre 1 y 100 caracteres'),

    body('abreviatura')
        .optional()
        .isString()
        .withMessage('La abreviatura debe ser un texto')
        .bail()
        .trim()
        .isLength({ min: 1, max: 20 })
        .withMessage('La abreviatura debe contener entre 1 y 20 caracteres')
        .bail()
        .toUpperCase(),

    body('descripcion')
        .optional({ nullable: true })
        .isString()
        .withMessage('La descripción debe ser un texto')
        .bail()
        .trim()
        .isLength({ max: 250 })
        .withMessage('La descripción no puede superar los 250 caracteres'),

    body('activo')
        .optional()
        .isBoolean()
        .withMessage('El estado debe ser un valor booleano')
        .toBoolean(),

    // Evitar actualizaciones vacías y campos no permitidos
    body().custom((_, { req }) => {

        const permitidos = [
            'nombre',
            'abreviatura',
            'descripcion',
            'activo'
        ];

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


// Validar cambio de estado de Unidad de Medida
const cambiarEstadoUnidadMedidaValidator = [

    param('id')
        .isInt({ gt: 0 })
        .withMessage('El ID de la unidad de medida debe ser un entero positivo')
        .toInt(),

    body('activo')
        .notEmpty()
        .withMessage('El estado es obligatorio')
        .bail()
        .isBoolean()
        .withMessage('El estado debe ser un valor booleano')
        .toBoolean(),

    // Evitar campos adicionales
    body().custom((_, { req }) => {

        const campos = Object.keys(req.body);

        const camposInvalidos = campos.filter(
            campo => campo !== 'activo'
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


// Validar ID de Unidad de Medida
const obtenerIDUnidadMedidaValidator = [

    param('id')
        .isInt({ gt: 0 })
        .withMessage('El ID de la unidad de medida debe ser un entero positivo')
        .toInt(),

    validateRequest
];


// Validar nombre de Unidad de Medida
const obtenerNombreUnidadMedidaValidator = [

    param('nombre')
        .notEmpty()
        .withMessage('El nombre de la unidad de medida es obligatorio')
        .bail()
        .isString()
        .withMessage('El nombre debe ser un texto')
        .bail()
        .trim(),

    validateRequest
];


// Validar abreviatura de Unidad de Medida
const obtenerAbreviaturaUnidadMedidaValidator = [

    param('abreviatura')
        .notEmpty()
        .withMessage('La abreviatura es obligatoria')
        .bail()
        .isString()
        .withMessage('La abreviatura debe ser un texto')
        .bail()
        .trim()
        .toUpperCase(),

    validateRequest
];


export {
    createUnidadMedidaValidator,
    updateUnidadMedidaValidator,
    cambiarEstadoUnidadMedidaValidator,
    obtenerIDUnidadMedidaValidator,
    obtenerNombreUnidadMedidaValidator,
    obtenerAbreviaturaUnidadMedidaValidator
};
