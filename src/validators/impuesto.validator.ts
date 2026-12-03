import { body, param } from 'express-validator';
import { validateRequest } from '../middlewares/validateRequest.js';

// Reglas de entrada declaradas para nombre y porcentaje de impuestos.
export const createImpuestoValidator = [
  body('nombre')
    .notEmpty().withMessage('El nombre es obligatorio')
    .isString().withMessage('El nombre debe ser una cadena de texto')
    .isLength({ max: 80 }).withMessage('El nombre no debe superar los 80 caracteres')
    .trim(),
  
    body('porcentaje')
    .notEmpty().withMessage('El porcentaje es obligatorio')
    .isFloat({ min: 0, max: 100 }).withMessage('El porcentaje debe ser un número entre 0 y 100'),
  
    body('descripcion')
    .notEmpty().withMessage('La descripción es obligatoria')
    .isString().withMessage('La descripción debe ser una cadena de texto')
    .isLength({ max: 200 }).withMessage('La descripción no debe superar los 200 caracteres'),

    body('codigo')
    .notEmpty().withMessage('El código es obligatorio')
    .isString().withMessage('El código debe ser una cadena de texto')
    .isLength({ max: 20 }).withMessage('El código no debe superar los 20 caracteres')
    .trim(),
    validateRequest
];

export const impuestoIDValidator = [
    param('id')
    .isInt({ gt: 1 }).withMessage('El ID en la URL debe ser un número entero válido')
    .toInt(),
    validateRequest
];

export const impuestoCodigoValidator = [
    param('codigo')
    .notEmpty().withMessage('El código es obligatorio')
    .isString().withMessage('El código debe ser una cadena de texto')
    .isLength({ max: 20 }).withMessage('El código no debe superar los 20 caracteres')
    .trim(),
    validateRequest
];

export const updateImpuestoValidator = [
    param('id')
    .isInt({ gt: 1 }).withMessage('El ID en la URL debe ser un número entero válido')
    .toInt(),

    body('nombre')
    .optional()
    .isString().withMessage('El nombre debe ser una cadena de texto')
    .isLength({ max: 80 }).withMessage('El nombre no debe superar los 80 caracteres')
    .trim(),

    body('porcentaje')
    .optional()
    .isFloat({ min: 0, max: 100 }).withMessage('El porcentaje debe ser un número entre 0 y 100')
    .toFloat(),

    body('descripcion')
    .optional()
    .isString().withMessage('La descripción debe ser una cadena de texto')
    .isLength({ max: 200 }).withMessage('La descripción no debe superar los 200 caracteres'),

    body('codigo')
    .optional()
    .isString().withMessage('El código debe ser una cadena de texto')
    .isLength({ max: 20 }).withMessage('El código no debe superar los 20 caracteres')
    .trim(),

    body('activo')
    .optional()
    .isBoolean().withMessage('El campo activo debe ser un valor booleano')
    .toBoolean(),
    validateRequest
];
