
import { body, param } from 'express-validator';
import { validateRequest } from '../middlewares/validateRequest.js';

// Campos permitidos de Proveedor.
const camposPermitidos = [
    'nombre',
    'contacto',
    'telefono',
    'email',
    'direccion',
    'ciudad',
    'activo',
    'cuit',
    'provincia',
    'pais',
    'codigoPostal',
    'notas',
    'plazoEntrega',
    'diasEntrega',
    'condicionFiscal'
];

// Validar creación de Proveedor.
const createProveedorValidator = [

    body('nombre')
        .trim()
        .notEmpty()
        .withMessage('El nombre del proveedor es obligatorio')
        .bail()
        .isLength({ max: 100 })
        .withMessage('El nombre no puede superar los 100 caracteres'),

    body('contacto')
        .trim()
        .notEmpty()
        .withMessage('El contacto del proveedor es obligatorio')
        .bail()
        .isLength({ max: 100 })
        .withMessage('El contacto no puede superar los 100 caracteres'),

    body('telefono')
        .trim()
        .notEmpty()
        .withMessage('El teléfono del proveedor es obligatorio')
        .bail()
        .isLength({ max: 30 })
        .withMessage('El teléfono no puede superar los 30 caracteres'),

    body('email')
        .trim()
        .notEmpty()
        .withMessage('El email del proveedor es obligatorio')
        .bail()
        .isEmail()
        .withMessage('El email del proveedor no es válido')
        .bail()
        .isLength({ max: 100 })
        .withMessage('El email no puede superar los 100 caracteres')
        .normalizeEmail(),

    body('direccion')
        .trim()
        .notEmpty()
        .withMessage('La dirección del proveedor es obligatoria')
        .bail()
        .isLength({ max: 150 })
        .withMessage('La dirección no puede superar los 150 caracteres'),

    body('ciudad')
        .trim()
        .notEmpty()
        .withMessage('La ciudad del proveedor es obligatoria')
        .bail()
        .isLength({ max: 80 })
        .withMessage('La ciudad no puede superar los 80 caracteres'),

    body('activo')
        .optional()
        .isBoolean()
        .withMessage('El estado activo debe ser booleano')
        .toBoolean(),

    body('cuit')
        .trim()
        .notEmpty()
        .withMessage('El CUIT del proveedor es obligatorio')
        .bail()
        .matches(/^\d{2}-\d{8}-\d{1}$/)
        .withMessage('El CUIT debe tener el formato XX-XXXXXXXX-X'),

    body('provincia')
        .trim()
        .notEmpty()
        .withMessage('La provincia del proveedor es obligatoria')
        .bail()
        .isLength({ max: 80 })
        .withMessage('La provincia no puede superar los 80 caracteres'),

    body('pais')
        .trim()
        .notEmpty()
        .withMessage('El país del proveedor es obligatorio')
        .bail()
        .isLength({ max: 80 })
        .withMessage('El país no puede superar los 80 caracteres'),

    body('codigoPostal')
        .trim()
        .notEmpty()
        .withMessage('El código postal es obligatorio')
        .bail()
        .isLength({ max: 10 })
        .withMessage('El código postal no puede superar los 10 caracteres'),

    body('notas')
        .optional({ values: 'null' })
        .isString()
        .withMessage('Las notas deben ser un texto')
        .bail()
        .trim()
        .isLength({ max: 200 })
        .withMessage('Las notas no pueden superar los 200 caracteres'),

    body('plazoEntrega')
        .notEmpty()
        .withMessage('El plazo de entrega es obligatorio')
        .bail()
        .isInt({ min: 0 })
        .withMessage('El plazo de entrega debe ser un entero mayor o igual a cero')
        .toInt(),

    body('diasEntrega')
        .notEmpty()
        .withMessage('Los días de entrega son obligatorios')
        .bail()
        .isInt({ min: 0 })
        .withMessage('Los días de entrega deben ser un entero mayor o igual a cero')
        .toInt(),

    body('condicionFiscal')
        .optional()
        .trim()
        .notEmpty()
        .withMessage('La condición fiscal no puede estar vacía')
        .bail()
        .isLength({ max: 50 })
        .withMessage('La condición fiscal no puede superar los 50 caracteres'),

    // Verificar que no se envíen campos desconocidos.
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


// Validar actualización de Proveedor.
const updateProveedorValidator = [

    body('nombre')
        .optional()
        .isString()
        .withMessage('El nombre debe ser un texto')
        .bail()
        .trim()
        .notEmpty()
        .withMessage('El nombre no puede estar vacío')
        .bail()
        .isLength({ max: 100 })
        .withMessage('El nombre no puede superar los 100 caracteres'),

    body('contacto')
        .optional()
        .isString()
        .withMessage('El contacto debe ser un texto')
        .bail()
        .trim()
        .notEmpty()
        .withMessage('El contacto no puede estar vacío')
        .bail()
        .isLength({ max: 100 })
        .withMessage('El contacto no puede superar los 100 caracteres'),

    body('telefono')
        .optional()
        .isString()
        .withMessage('El teléfono debe ser un texto')
        .bail()
        .trim()
        .notEmpty()
        .withMessage('El teléfono no puede estar vacío')
        .bail()
        .isLength({ max: 30 })
        .withMessage('El teléfono no puede superar los 30 caracteres'),

    body('email')
        .optional()
        .isString()
        .withMessage('El email debe ser un texto')
        .bail()
        .trim()
        .notEmpty()
        .withMessage('El email no puede estar vacío')
        .bail()
        .isEmail()
        .withMessage('El email del proveedor no es válido')
        .bail()
        .isLength({ max: 100 })
        .withMessage('El email no puede superar los 100 caracteres')
        .normalizeEmail(),

    body('direccion')
        .optional()
        .isString()
        .withMessage('La dirección debe ser un texto')
        .bail()
        .trim()
        .notEmpty()
        .withMessage('La dirección no puede estar vacía')
        .bail()
        .isLength({ max: 150 })
        .withMessage('La dirección no puede superar los 150 caracteres'),

    body('ciudad')
        .optional()
        .isString()
        .withMessage('La ciudad debe ser un texto')
        .bail()
        .trim()
        .notEmpty()
        .withMessage('La ciudad no puede estar vacía')
        .bail()
        .isLength({ max: 80 })
        .withMessage('La ciudad no puede superar los 80 caracteres'),

    body('activo')
        .optional()
        .isBoolean()
        .withMessage('El estado activo debe ser booleano')
        .toBoolean(),

    body('cuit')
        .optional()
        .isString()
        .withMessage('El CUIT debe ser un texto')
        .bail()
        .trim()
        .matches(/^\d{2}-\d{8}-\d{1}$/)
        .withMessage('El CUIT debe tener el formato XX-XXXXXXXX-X'),

    body('provincia')
        .optional()
        .isString()
        .withMessage('La provincia debe ser un texto')
        .bail()
        .trim()
        .notEmpty()
        .withMessage('La provincia no puede estar vacía')
        .bail()
        .isLength({ max: 80 })
        .withMessage('La provincia no puede superar los 80 caracteres'),

    body('pais')
        .optional()
        .isString()
        .withMessage('El país debe ser un texto')
        .bail()
        .trim()
        .notEmpty()
        .withMessage('El país no puede estar vacío')
        .bail()
        .isLength({ max: 80 })
        .withMessage('El país no puede superar los 80 caracteres'),

    body('codigoPostal')
        .optional()
        .isString()
        .withMessage('El código postal debe ser un texto')
        .bail()
        .trim()
        .notEmpty()
        .withMessage('El código postal no puede estar vacío')
        .bail()
        .isLength({ max: 10 })
        .withMessage('El código postal no puede superar los 10 caracteres'),

    body('notas')
        .optional({ values: 'null' })
        .isString()
        .withMessage('Las notas deben ser un texto')
        .bail()
        .trim()
        .isLength({ max: 200 })
        .withMessage('Las notas no pueden superar los 200 caracteres'),

    body('plazoEntrega')
        .optional()
        .isInt({ min: 0 })
        .withMessage('El plazo de entrega debe ser un entero mayor o igual a cero')
        .toInt(),

    body('diasEntrega')
        .optional()
        .isInt({ min: 0 })
        .withMessage('Los días de entrega deben ser un entero mayor o igual a cero')
        .toInt(),

    body('condicionFiscal')
        .optional()
        .isString()
        .withMessage('La condición fiscal debe ser un texto')
        .bail()
        .trim()
        .notEmpty()
        .withMessage('La condición fiscal no puede estar vacía')
        .bail()
        .isLength({ max: 50 })
        .withMessage('La condición fiscal no puede superar los 50 caracteres'),

    // Evitar actualizaciones vacías y campos no permitidos.
    body().custom((_, { req }) => {
        if (!req.body || Object.keys(req.body).length === 0) {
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


// Validar ID de Proveedor.
const obtenerIDProveedorValidator = [
    param('id')
        .isInt({ gt: 0 })
        .withMessage('El ID del proveedor debe ser un entero positivo')
        .toInt(),

    validateRequest
];


// Validar nombre de Proveedor.
const obtenerNombreProveedorValidator = [
    param('nombre')
        .trim()
        .notEmpty()
        .withMessage('El nombre del proveedor es obligatorio')
        .bail()
        .isLength({ max: 100 })
        .withMessage('El nombre no puede superar los 100 caracteres'),

    validateRequest
];


// Validar CUIT de Proveedor.
const obtenerCuitProveedorValidator = [
    param('cuit')
        .trim()
        .matches(/^\d{2}-\d{8}-\d{1}$/)
        .withMessage('El CUIT debe tener el formato XX-XXXXXXXX-X'),

    validateRequest
];


// Validar ciudad de Proveedor.
const obtenerCiudadProveedorValidator = [
    param('ciudad')
        .trim()
        .notEmpty()
        .withMessage('La ciudad es obligatoria')
        .bail()
        .isLength({ max: 80 })
        .withMessage('La ciudad no puede superar los 80 caracteres'),

    validateRequest
];


// Validar provincia de Proveedor.
const obtenerProvinciaProveedorValidator = [
    param('provincia')
        .trim()
        .notEmpty()
        .withMessage('La provincia es obligatoria')
        .bail()
        .isLength({ max: 80 })
        .withMessage('La provincia no puede superar los 80 caracteres'),

    validateRequest
];


export {
    createProveedorValidator,
    updateProveedorValidator,
    obtenerIDProveedorValidator,
    obtenerNombreProveedorValidator,
    obtenerCuitProveedorValidator,
    obtenerCiudadProveedorValidator,
    obtenerProvinciaProveedorValidator
};
