
import { body, param } from 'express-validator';
import { validateRequest } from '../middlewares/validateRequest.js';

// Campos permitidos de Sucursales
const camposPermitidos = [
    'nombre',
    'direccion',
    'ciudad',
    'telefono',
    'provincia',
    'pais',
    'email',
    'codigoPostal',
    'responsable',
    'activo'
];

// Validar campos desconocidos
const validarCamposPermitidos = () => {
    return body().custom((_, { req }) => {
        const camposInvalidos = Object.keys(req.body).filter(
            campo => !camposPermitidos.includes(campo)
        );

        if (camposInvalidos.length > 0) {
            throw new Error(
                `Campos no permitidos: ${camposInvalidos.join(', ')}`
            );
        }

        return true;
    });
};

// Validar creación de Sucursal
const createSucursalValidator = [
    body('nombre')
        .trim()
        .notEmpty()
        .withMessage('El nombre de la sucursal es obligatorio')
        .bail()
        .isLength({ max: 100 })
        .withMessage('El nombre no puede superar los 100 caracteres'),

    body('direccion')
        .trim()
        .notEmpty()
        .withMessage('La dirección es obligatoria')
        .bail()
        .isLength({ max: 150 })
        .withMessage('La dirección no puede superar los 150 caracteres'),

    body('ciudad')
        .trim()
        .notEmpty()
        .withMessage('La ciudad es obligatoria')
        .bail()
        .isLength({ max: 80 })
        .withMessage('La ciudad no puede superar los 80 caracteres'),

    body('telefono')
        .trim()
        .notEmpty()
        .withMessage('El teléfono es obligatorio')
        .bail()
        .isLength({ max: 30 })
        .withMessage('El teléfono no puede superar los 30 caracteres'),

    body('provincia')
        .trim()
        .notEmpty()
        .withMessage('La provincia es obligatoria')
        .bail()
        .isLength({ max: 80 })
        .withMessage('La provincia no puede superar los 80 caracteres'),

    body('pais')
        .trim()
        .notEmpty()
        .withMessage('El país es obligatorio')
        .bail()
        .isLength({ max: 80 })
        .withMessage('El país no puede superar los 80 caracteres'),

    body('email')
        .trim()
        .notEmpty()
        .withMessage('El email es obligatorio')
        .bail()
        .isEmail()
        .withMessage('Debe proporcionar un email válido')
        .bail()
        .isLength({ max: 100 })
        .withMessage('El email no puede superar los 100 caracteres')
        .normalizeEmail(),

    body('codigoPostal')
        .trim()
        .notEmpty()
        .withMessage('El código postal es obligatorio')
        .bail()
        .isLength({ max: 10 })
        .withMessage('El código postal no puede superar los 10 caracteres'),

    body('responsable')
        .trim()
        .notEmpty()
        .withMessage('El responsable es obligatorio')
        .bail()
        .isLength({ max: 100 })
        .withMessage('El responsable no puede superar los 100 caracteres'),

    body('activo')
        .optional()
        .isBoolean()
        .withMessage('El estado activo debe ser booleano')
        .toBoolean(),

    validarCamposPermitidos(),

    validateRequest
];


// Validar actualización de Sucursal
const updateSucursalValidator = [
    body('nombre')
        .optional()
        .trim()
        .notEmpty()
        .withMessage('El nombre no puede estar vacío')
        .bail()
        .isLength({ max: 100 })
        .withMessage('El nombre no puede superar los 100 caracteres'),

    body('direccion')
        .optional()
        .trim()
        .notEmpty()
        .withMessage('La dirección no puede estar vacía')
        .bail()
        .isLength({ max: 150 })
        .withMessage('La dirección no puede superar los 150 caracteres'),

    body('ciudad')
        .optional()
        .trim()
        .notEmpty()
        .withMessage('La ciudad no puede estar vacía')
        .bail()
        .isLength({ max: 80 })
        .withMessage('La ciudad no puede superar los 80 caracteres'),

    body('telefono')
        .optional()
        .trim()
        .notEmpty()
        .withMessage('El teléfono no puede estar vacío')
        .bail()
        .isLength({ max: 30 })
        .withMessage('El teléfono no puede superar los 30 caracteres'),

    body('provincia')
        .optional()
        .trim()
        .notEmpty()
        .withMessage('La provincia no puede estar vacía')
        .bail()
        .isLength({ max: 80 })
        .withMessage('La provincia no puede superar los 80 caracteres'),

    body('pais')
        .optional()
        .trim()
        .notEmpty()
        .withMessage('El país no puede estar vacío')
        .bail()
        .isLength({ max: 80 })
        .withMessage('El país no puede superar los 80 caracteres'),

    body('email')
        .optional()
        .trim()
        .notEmpty()
        .withMessage('El email no puede estar vacío')
        .bail()
        .isEmail()
        .withMessage('Debe proporcionar un email válido')
        .bail()
        .isLength({ max: 100 })
        .withMessage('El email no puede superar los 100 caracteres')
        .normalizeEmail(),

    body('codigoPostal')
        .optional()
        .trim()
        .notEmpty()
        .withMessage('El código postal no puede estar vacío')
        .bail()
        .isLength({ max: 10 })
        .withMessage('El código postal no puede superar los 10 caracteres'),

    body('responsable')
        .optional()
        .trim()
        .notEmpty()
        .withMessage('El responsable no puede estar vacío')
        .bail()
        .isLength({ max: 100 })
        .withMessage('El responsable no puede superar los 100 caracteres'),

    body('activo')
        .optional()
        .isBoolean()
        .withMessage('El estado activo debe ser booleano')
        .toBoolean(),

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


// Validar ID de Sucursal
const obtenerIDSucursalValidator = [
    param('id')
        .isInt({ gt: 0 })
        .withMessage('El ID de la sucursal debe ser un entero positivo')
        .toInt(),

    validateRequest
];


// Validar ciudad
const obtenerCiudadSucursalValidator = [
    param('ciudad')
        .trim()
        .notEmpty()
        .withMessage('La ciudad es obligatoria')
        .isLength({ max: 80 })
        .withMessage('La ciudad no puede superar los 80 caracteres'),

    validateRequest
];


// Validar provincia
const obtenerProvinciaSucursalValidator = [
    param('provincia')
        .trim()
        .notEmpty()
        .withMessage('La provincia es obligatoria')
        .isLength({ max: 80 })
        .withMessage('La provincia no puede superar los 80 caracteres'),

    validateRequest
];


// Validar país
const obtenerPaisSucursalValidator = [
    param('pais')
        .trim()
        .notEmpty()
        .withMessage('El país es obligatorio')
        .isLength({ max: 80 })
        .withMessage('El país no puede superar los 80 caracteres'),

    validateRequest
];


// Validar email
const obtenerEmailSucursalValidator = [
    param('email')
        .trim()
        .notEmpty()
        .withMessage('El email es obligatorio')
        .bail()
        .isEmail()
        .withMessage('Debe proporcionar un email válido'),

    validateRequest
];


// Validar estado de sucursal
const obtenerEstadoSucursalValidator = [
    param('activo')
        .isIn(['true', 'false'])
        .withMessage('El estado debe ser true o false'),

    validateRequest
];


export {
    createSucursalValidator,
    updateSucursalValidator,
    obtenerIDSucursalValidator,
    obtenerCiudadSucursalValidator,
    obtenerProvinciaSucursalValidator,
    obtenerPaisSucursalValidator,
    obtenerEmailSucursalValidator,
    obtenerEstadoSucursalValidator
};
