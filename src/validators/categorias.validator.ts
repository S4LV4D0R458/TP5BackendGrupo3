import { body, param } from 'express-validator';
import { validateRequest } from '../middlewares/validateRequest.js';

// Reglas de entrada declaradas para nombre y descripción de categorías.
export const createCategoriasValidator = [
  body('nombre')
    .notEmpty().withMessage('El nombre es obligatorio')
    .isString().withMessage('El nombre debe ser una cadena de texto')
    .isLength({ max: 80 }).withMessage('El nombre no debe superar los 80 caracteres')
    .trim(),
  body('descripcion')
    .notEmpty().withMessage('La descripción es obligatoria')
    .isString().withMessage('La descripción debe ser una cadena de texto')
    .isLength({ max: 200 }).withMessage('La descripción no debe superar los 200 caracteres'),
  body('imagen')
    .notEmpty().withMessage('La imagen es obligatoria')
    .isString().withMessage('La imagen debe ser una cadena de texto')
    .isLength({ max: 200 }).withMessage('La imagen no debe superar los 200 caracteres')
    .trim(),
  body('categoriaPadreId')
    .optional()
    .isInt({ gt: 0 }).withMessage('El ID de la categoría padre debe ser un número entero válido'),
  validateRequest
];

export const obtenerIDValidator = [
  // El identificador de la ruta debe ser un entero positivo.
  param('id')
    .isInt({ gt: 0 }).withMessage('El ID en la URL debe ser un número entero válido'),
  validateRequest
];