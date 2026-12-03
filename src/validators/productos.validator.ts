import { body, param, query } from 'express-validator';
import { validateRequest } from '../middlewares/validateRequest.js';

export const createProductoValidator = [
  body('codigo')
    .notEmpty().withMessage('El código es obligatorio')
    .bail()
    .isString().withMessage('El código debe ser una cadena de texto')
    .trim()
    .isLength({ max: 50 }).withMessage('El código no puede superar los 50 caracteres'),

 body('nombre')
    .notEmpty().withMessage('El nombre es obligatorio')
    .bail()
    .isString().withMessage('El nombre debe ser una cadena de texto')
    .bail()
    .trim()
    .isLength({ max: 100 })
    .withMessage('El nombre no puede superar los 100 caracteres'),

  // Descripción.
  body('descripcion')
    .optional({ values: 'null' })
    .isString().withMessage('La descripción debe ser un texto')
    .bail()
    .isLength({ max: 200 })
    .withMessage('La descripción no puede superar los 200 caracteres'),

  // Precio.
  body('precio')
    .notEmpty().withMessage('El precio es obligatorio')
    .bail()
    .isFloat({ min: 0 })
    .withMessage('El precio debe ser un número mayor o igual a 0')
    .toFloat(),

  // Peso.
  body('peso')
    .optional({ values: 'null' })
    .isFloat({ min: 0 })
    .withMessage('El peso debe ser un número mayor o igual a 0')
    .toFloat(),

  // Stock mínimo.
  body('stockMinimo')
    .optional()
    .isInt({ min: 0 })
    .withMessage('El stock mínimo debe ser un entero mayor o igual a 0')
    .toInt(),

  // Stock.
  body('stock')
    .optional()
    .isInt({ min: 0 })
    .withMessage('El stock debe ser un entero mayor o igual a 0')
    .toInt(),

  // Proveedor.
  body('proveedor_id')
    .notEmpty().withMessage('El proveedor es obligatorio')
    .bail()
    .isInt({ gt: 0 })
    .withMessage('El ID del proveedor debe ser un entero positivo')
    .toInt(),

  // Categoría.
  body('categoria_id')
    .notEmpty().withMessage('La categoría es obligatoria')
    .bail()
    .isInt({ gt: 0 })
    .withMessage('El ID de categoría debe ser un entero positivo')
    .toInt(),

  // Marca.
  body('marca_id')
    .notEmpty().withMessage('La marca es obligatoria')
    .bail()
    .isInt({ gt: 0 })
    .withMessage('El ID de marca debe ser un entero positivo')
    .toInt(),

  // Unidad de medida.
  body('unidad_medida_id')
    .notEmpty().withMessage('La unidad de medida es obligatoria')
    .bail()
    .isInt({ gt: 0 })
    .withMessage('El ID de unidad de medida debe ser un entero positivo')
    .toInt(),

  // Impuesto.
  body('impuesto_id')
    .notEmpty().withMessage('El impuesto es obligatorio')
    .bail()
    .isInt({ gt: 0 })
    .withMessage('El ID de impuesto debe ser un entero positivo')
    .toInt(),

  // Imagen.
  body('imagen')
    .optional({ values: 'null' })
    .isString().withMessage('La imagen debe ser un texto')
    .bail()
    .isLength({ max: 200 })
    .withMessage('La imagen no puede superar los 200 caracteres'),

  // Estado.
  body('activo')
    .optional()
    .isBoolean()
    .withMessage('El campo activo debe ser booleano')
    .toBoolean(),

  validateRequest,
];


// Validador del ID recibido por parámetro.
export const obtenerIDValidator = [
  param('id')
    .isInt({ gt: 0 })
    .withMessage('El ID en la URL debe ser un número entero positivo'),

  validateRequest,
];


// Validador de filtros del listado.
export const filtrosProductoValidator = [
  query('categoria_id')
    .optional()
    .isInt({ gt: 0 })
    .withMessage('El ID de categoría debe ser un entero positivo'),

  query('proveedor_id')
    .optional()
    .isInt({ gt: 0 })
    .withMessage('El ID de proveedor debe ser un entero positivo'),

  query('marca_id')
    .optional()
    .isInt({ gt: 0 })
    .withMessage('El ID de marca debe ser un entero positivo'),

  query('unidad_medida_id')
    .optional()
    .isInt({ gt: 0 })
    .withMessage('El ID de unidad de medida debe ser un entero positivo'),

  query('impuesto_id')
    .optional()
    .isInt({ gt: 0 })
    .withMessage('El ID de impuesto debe ser un entero positivo'),

  query('precio_min')
    .optional()
    .isFloat({ min: 0 })
    .withMessage('El precio mínimo debe ser mayor o igual a 0'),

  query('precio_max')
    .optional()
    .isFloat({ min: 0 })
    .withMessage('El precio máximo debe ser mayor o igual a 0'),

  query('activo')
    .optional()
    .isIn(['true', 'false'])
    .withMessage('El filtro activo debe ser true o false'),

  query('q')
    .optional()
    .isString()
    .withMessage('El parámetro de búsqueda debe ser un texto'),

  validateRequest,
];


// Validador del límite de stock bajo.
export const stockBajoValidator = [
  query('limite')
    .optional()
    .isInt({ min: 0 })
    .withMessage('El límite debe ser un entero mayor o igual a 0'),

  validateRequest,
];