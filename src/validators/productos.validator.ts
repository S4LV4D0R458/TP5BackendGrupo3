
import { body, param } from 'express-validator';
import { validateRequest } from '../middlewares/validateRequest.js';


// Campos permitidos de Producto
const camposPermitidos = [
    'codigo',
    'nombre',
    'descripcion',
    'precio',
    'peso',
    'stockMinimo',
    'stock',
    'categoriaId',
    'proveedorId',
    'marcaId',
    'imagen',
    'activo',
    'unidadmedidaId',
    'impuestoId'
];


// Validar creación de Producto
const createProductoValidator = [

    body('codigo')
        .trim()
        .notEmpty()
        .withMessage('El código del producto es obligatorio')
        .bail()
        .isLength({ max: 50 })
        .withMessage('El código no puede superar los 50 caracteres'),

    body('nombre')
        .trim()
        .notEmpty()
        .withMessage('El nombre del producto es obligatorio')
        .bail()
        .isLength({ max: 100 })
        .withMessage('El nombre no puede superar los 100 caracteres'),

    body('descripcion')
        .optional({ values: 'null' })
        .isString()
        .withMessage('La descripción debe ser un texto')
        .bail()
        .trim()
        .isLength({ max: 200 })
        .withMessage('La descripción no puede superar los 200 caracteres'),

    body('precio')
        .notEmpty()
        .withMessage('El precio es obligatorio')
        .bail()
        .isFloat({ gt: 0 })
        .withMessage('El precio debe ser un número positivo')
        .bail()
        .matches(/^\d+(\.\d{1,2})?$/)
        .withMessage('El precio no puede tener más de 2 decimales')
        .toFloat(),

    body('peso')
        .optional({ values: 'null' })
        .isFloat({ gt: 0 })
        .withMessage('El peso debe ser un número positivo')
        .bail()
        .matches(/^\d+(\.\d{1,3})?$/)
        .withMessage('El peso no puede tener más de 3 decimales')
        .toFloat(),

    body('stockMinimo')
        .optional()
        .isInt({ min: 0 })
        .withMessage('El stock mínimo debe ser un entero mayor o igual a cero')
        .toInt(),

    body('stock')
        .optional()
        .isInt({ min: 0 })
        .withMessage('El stock debe ser un entero mayor o igual a cero')
        .toInt(),

    body('categoriaId')
        .notEmpty()
        .withMessage('La categoría es obligatoria')
        .bail()
        .isInt({ gt: 0 })
        .withMessage('El ID de la categoría debe ser un entero positivo')
        .toInt(),

    body('proveedorId')
        .notEmpty()
        .withMessage('El proveedor es obligatorio')
        .bail()
        .isInt({ gt: 0 })
        .withMessage('El ID del proveedor debe ser un entero positivo')
        .toInt(),

    body('marcaId')
        .notEmpty()
        .withMessage('La marca es obligatoria')
        .bail()
        .isInt({ gt: 0 })
        .withMessage('El ID de la marca debe ser un entero positivo')
        .toInt(),

    body('imagen')
        .optional({ values: 'null' })
        .isString()
        .withMessage('La imagen debe ser un texto')
        .bail()
        .trim()
        .isLength({ max: 200 })
        .withMessage('La imagen no puede superar los 200 caracteres'),

    body('activo')
        .optional()
        .isBoolean()
        .withMessage('El estado activo debe ser booleano')
        .toBoolean(),

    body('unidadmedidaId')
        .notEmpty()
        .withMessage('La unidad de medida es obligatoria')
        .bail()
        .isInt({ gt: 0 })
        .withMessage('El ID de unidad de medida debe ser un entero positivo')
        .toInt(),

    body('impuestoId')
        .notEmpty()
        .withMessage('El impuesto es obligatorio')
        .bail()
        .isInt({ gt: 0 })
        .withMessage('El ID del impuesto debe ser un entero positivo')
        .toInt(),

    // Verificar que no se envíen campos desconocidos
    body().custom((_, { req }) => {
        const camposInvalidos = Object.keys(req.body).filter(
            campo => !camposPermitidos.includes(campo)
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


// Validar actualización de Producto
const updateProductoValidator = [

    body('codigo')
        .optional()
        .trim()
        .notEmpty()
        .withMessage('El código no puede estar vacío')
        .bail()
        .isLength({ max: 50 })
        .withMessage('El código no puede superar los 50 caracteres'),

    body('nombre')
        .optional()
        .trim()
        .notEmpty()
        .withMessage('El nombre no puede estar vacío')
        .bail()
        .isLength({ max: 100 })
        .withMessage('El nombre no puede superar los 100 caracteres'),

    body('descripcion')
        .optional({ values: 'null' })
        .isString()
        .withMessage('La descripción debe ser un texto')
        .bail()
        .trim()
        .isLength({ max: 200 })
        .withMessage('La descripción no puede superar los 200 caracteres'),

    body('precio')
        .optional()
        .isFloat({ gt: 0 })
        .withMessage('El precio debe ser un número positivo')
        .bail()
        .matches(/^\d+(\.\d{1,2})?$/)
        .withMessage('El precio no puede tener más de 2 decimales')
        .toFloat(),

    body('peso')
        .optional({ values: 'null' })
        .isFloat({ gt: 0 })
        .withMessage('El peso debe ser un número positivo')
        .bail()
        .matches(/^\d+(\.\d{1,3})?$/)
        .withMessage('El peso no puede tener más de 3 decimales')
        .toFloat(),

    body('stockMinimo')
        .optional()
        .isInt({ min: 0 })
        .withMessage('El stock mínimo debe ser un entero mayor o igual a cero')
        .toInt(),

    body('stock')
        .optional()
        .isInt({ min: 0 })
        .withMessage('El stock debe ser un entero mayor o igual a cero')
        .toInt(),

    body('categoriaId')
        .optional()
        .isInt({ gt: 0 })
        .withMessage('El ID de la categoría debe ser un entero positivo')
        .toInt(),

    body('proveedorId')
        .optional()
        .isInt({ gt: 0 })
        .withMessage('El ID del proveedor debe ser un entero positivo')
        .toInt(),

    body('marcaId')
        .optional()
        .isInt({ gt: 0 })
        .withMessage('El ID de la marca debe ser un entero positivo')
        .toInt(),

    body('imagen')
        .optional({ values: 'null' })
        .isString()
        .withMessage('La imagen debe ser un texto')
        .bail()
        .trim()
        .isLength({ max: 200 })
        .withMessage('La imagen no puede superar los 200 caracteres'),

    body('activo')
        .optional()
        .isBoolean()
        .withMessage('El estado activo debe ser booleano')
        .toBoolean(),

    body('unidadmedidaId')
        .optional()
        .isInt({ gt: 0 })
        .withMessage('El ID de unidad de medida debe ser un entero positivo')
        .toInt(),

    body('impuestoId')
        .optional()
        .isInt({ gt: 0 })
        .withMessage('El ID del impuesto debe ser un entero positivo')
        .toInt(),

    // Evitar actualizaciones vacías y campos no permitidos
    body().custom((_, { req }) => {
        if (Object.keys(req.body).length === 0) {
            throw new Error(
                'Debe enviar al menos un campo para actualizar'
            );
        }

        const camposInvalidos = Object.keys(req.body).filter(
            campo => !camposPermitidos.includes(campo)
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


// Validar ID de Producto
const obtenerIDProductoValidator = [
    param('id')
        .isInt({ gt: 0 })
        .withMessage('El ID del producto debe ser un entero positivo')
        .toInt(),

    validateRequest
];


// Validar código de Producto
const obtenerCodigoProductoValidator = [
    param('codigo')
        .trim()
        .notEmpty()
        .withMessage('El código del producto es obligatorio')
        .bail()
        .isLength({ max: 50 })
        .withMessage('El código no puede superar los 50 caracteres'),

    validateRequest
];


// Validar ID de Categoría
const obtenerCategoriaProductoValidator = [
    param('categoriaId')
        .isInt({ gt: 0 })
        .withMessage('El ID de la categoría debe ser un entero positivo')
        .toInt(),

    validateRequest
];


// Validar ID de Proveedor
const obtenerProveedorProductoValidator = [
    param('proveedorId')
        .isInt({ gt: 0 })
        .withMessage('El ID del proveedor debe ser un entero positivo')
        .toInt(),

    validateRequest
];


// Validar ID de Marca
const obtenerMarcaProductoValidator = [
    param('marcaId')
        .isInt({ gt: 0 })
        .withMessage('El ID de la marca debe ser un entero positivo')
        .toInt(),

    validateRequest
];


// Validar estado de Producto
const obtenerEstadoProductoValidator = [
    param('activo')
        .isIn(['true', 'false'])
        .withMessage('El estado debe ser true o false'),

    validateRequest
];


// Validar modificación de stock
const modificarStockProductoValidator = [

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
    createProductoValidator,
    updateProductoValidator,
    obtenerIDProductoValidator,
    obtenerCodigoProductoValidator,
    obtenerCategoriaProductoValidator,
    obtenerProveedorProductoValidator,
    obtenerMarcaProductoValidator,
    obtenerEstadoProductoValidator,
    modificarStockProductoValidator
};
