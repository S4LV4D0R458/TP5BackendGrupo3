import { body, param } from 'express-validator';
import { validateRequest } from '../middlewares/validateRequest.js';

// Validación para crear una categoría
const createCategoriaValidator = [

    body('imagen')
        .notEmpty().withMessage('La imagen de la categoría es obligatoria')
        .bail()
        .isString().withMessage('La imagen debe ser un texto')
        .bail()
        .trim()
        .notEmpty().withMessage('La imagen no puede estar vacía')
        .bail()
        .isLength({ max: 200 })
        .withMessage('La imagen no puede superar los 200 caracteres'),

    body('nombre')
        .notEmpty().withMessage('El nombre de la categoría es obligatorio')
        .bail()
        .isString().withMessage('El nombre debe ser un texto')
        .bail()
        .trim()
        .notEmpty().withMessage('El nombre no puede estar vacío')
        .bail()
        .isLength({ max: 80 })
        .withMessage('El nombre no puede superar los 80 caracteres'),

    body('descripcion')
        .notEmpty().withMessage('La descripción de la categoría es obligatoria')
        .bail()
        .isString().withMessage('La descripción debe ser un texto')
        .bail()
        .trim()
        .notEmpty().withMessage('La descripción no puede estar vacía')
        .bail()
        .isLength({ max: 200 })
        .withMessage('La descripción no puede superar los 200 caracteres'),

    body('categoriaPadreId')
        .optional({ nullable: true })
        .isInt({ gt: 0 })
        .withMessage('El ID de la categoría padre debe ser un entero positivo')
        .toInt(),

    validateRequest
];


// Validación para actualizar una categoría.
const updateCategoriaValidator = [

    body('imagen')
        .optional()
        .isString().withMessage('La imagen debe ser un texto')
        .bail()
        .trim()
        .notEmpty().withMessage('La imagen no puede estar vacía')
        .bail()
        .isLength({ max: 200 })
        .withMessage('La imagen no puede superar los 200 caracteres'),

    body('nombre')
        .optional()
        .isString().withMessage('El nombre debe ser un texto')
        .bail()
        .trim()
        .notEmpty().withMessage('El nombre no puede estar vacío')
        .bail()
        .isLength({ max: 80 })
        .withMessage('El nombre no puede superar los 80 caracteres'),

    body('descripcion')
        .optional()
        .isString().withMessage('La descripción debe ser un texto')
        .bail()
        .trim()
        .notEmpty().withMessage('La descripción no puede estar vacía')
        .bail()
        .isLength({ max: 200 })
        .withMessage('La descripción no puede superar los 200 caracteres'),

    body('categoriaPadreId')
        .optional({ nullable: true })
        .isInt({ gt: 0 })
        .withMessage('El ID de la categoría padre debe ser un entero positivo')
        .toInt(),

    // Evitar actualizaciones vacías.
    body().custom((_, { req }) => {
        if (Object.keys(req.body).length === 0) {
            throw new Error('Debe enviar al menos un campo para actualizar');
        }

        return true;
    }),

    validateRequest
];


// Validación para obtener una categoría por ID.
const obtenerIDCategoriaValidator = [

    param('id')
        .isInt({ gt: 0 })
        .withMessage('El ID de la categoría debe ser un entero positivo'),

    validateRequest
];


// Validación para obtener una categoría por nombre.
const obtenerPorNombreValidator = [

    param('nombre')
        .isString()
        .withMessage('El nombre de la categoría debe ser un texto')
        .bail()
        .trim()
        .notEmpty()
        .withMessage('El nombre de la categoría es obligatorio'),

    validateRequest
];


// Validación para obtener subcategorías.
const obtenerSubcategoriasValidator = [

    param('id')
        .isInt({ gt: 0 })
        .withMessage('El ID de la categoría padre debe ser un entero positivo'),

    validateRequest
];


// Validación para obtener categorías principales.
const obtenerPrincipalesValidator = [

    validateRequest
];


export {
    createCategoriaValidator,
    updateCategoriaValidator,
    obtenerIDCategoriaValidator,
    obtenerPorNombreValidator,
    obtenerSubcategoriasValidator,
    obtenerPrincipalesValidator
};
