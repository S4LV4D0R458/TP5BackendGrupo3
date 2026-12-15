
import { body, param } from 'express-validator';
import { validateRequest } from '../middlewares/validateRequest.js';

// Validación para crear un cliente.
const createClienteValidator = [

    body('cuilCuit')
        .notEmpty().withMessage('El CUIL/CUIT del cliente es obligatorio')
        .bail()
        .isString().withMessage('El CUIL/CUIT debe ser un texto')
        .bail()
        .trim()
        .isLength({ max: 13 })
        .withMessage('El CUIL/CUIT no puede superar los 13 caracteres'),

    body('nombre')
        .notEmpty().withMessage('El nombre del cliente es obligatorio')
        .bail()
        .isString().withMessage('El nombre debe ser un texto')
        .bail()
        .trim()
        .isLength({ min: 3, max: 100 })
        .withMessage('El nombre no puede superar los 100 caracteres'),

    body('apellido')
        .optional({ nullable: true })
        .isString().withMessage('El apellido debe ser un texto')
        .bail()
        .trim()
        .notEmpty().withMessage('El apellido no puede estar vacío')
        .bail()
        .isLength({ min: 3, max: 20 })
        .withMessage('El apellido no puede superar los 20 caracteres ni bajar de 3'),

    body('empresa')
        .optional({ nullable: true })
        .isString().withMessage('La empresa debe ser un texto')
        .bail()
        .trim()
        .notEmpty().withMessage('La empresa no puede estar vacía')
        .bail()
        .isLength({ max: 100 })
        .withMessage('La empresa no puede superar los 100 caracteres'),

    body('telefono')
        .notEmpty().withMessage('El teléfono del cliente es obligatorio')
        .bail()
        .isString().withMessage('El teléfono debe ser un texto')
        .bail()
        .trim()
        .isLength({ max: 30 })
        .withMessage('El teléfono no puede superar los 30 caracteres'),

    body('email')
        .notEmpty().withMessage('El email del cliente es obligatorio')
        .bail()
        .isEmail().withMessage('El email no es válido')
        .bail()
        .normalizeEmail()
        .isLength({ max: 100 })
        .withMessage('El email no puede superar los 100 caracteres'),

    body('password')
        .notEmpty().withMessage('La contraseña del empleado es obligatoria')
        .bail()
        .isString().withMessage('La contraseña debe ser un texto')
        .bail()
        .isLength({ min: 8, max: 255 })
        .withMessage('La contraseña debe tener entre 6 y 255 caracteres'),
    
    body('direccion')
        .notEmpty().withMessage('La dirección del cliente es obligatoria')
        .bail()
        .isString().withMessage('La dirección debe ser un texto')
        .bail()
        .trim()
        .isLength({ max: 150 })
        .withMessage('La dirección no puede superar los 150 caracteres'),

    body('ciudad')
        .notEmpty().withMessage('La ciudad del cliente es obligatoria')
        .bail()
        .isString().withMessage('La ciudad debe ser un texto')
        .bail()
        .trim()
        .isLength({ max: 80 })
        .withMessage('La ciudad no puede superar los 80 caracteres'),

    body('codigoPostal')
        .notEmpty().withMessage('El código postal es obligatorio')
        .bail()
        .isString().withMessage('El código postal debe ser un texto')
        .bail()
        .trim()
        .isLength({ max: 10 })
        .withMessage('El código postal no puede superar los 10 caracteres'),

    body('DNI')
        .notEmpty().withMessage('El DNI del cliente es obligatorio')
        .bail()
        .isString().withMessage('El DNI debe ser un texto')
        .bail()
        .trim()
        .isLength({ max: 15 })
        .withMessage('El DNI no puede superar los 15 caracteres'),

    body('razonSocial')
        .optional({ nullable: true })
        .isString().withMessage('La razón social debe ser un texto')
        .bail()
        .trim()
        .notEmpty().withMessage('La razón social no puede estar vacía')
        .bail()
        .isLength({ max: 200 })
        .withMessage('La razón social no puede superar los 200 caracteres'),

    body('saldoCuentaCorriente')
        .optional()
        .isFloat({
            min: -9999999999.99,
            max: 9999999999.99
        })
        .withMessage('El saldo de cuenta corriente no es válido')
        .toFloat(),

    body('limiteCredito')
        .optional()
        .isFloat({
            min: 0,
            max: 9999999999.99
        })
        .withMessage('El límite de crédito debe ser mayor o igual a 0')
        .toFloat(),

    body('provincia')
        .notEmpty().withMessage('La provincia del cliente es obligatoria')
        .bail()
        .isString().withMessage('La provincia debe ser un texto')
        .bail()
        .trim()
        .isLength({ max: 100 })
        .withMessage('La provincia no puede superar los 100 caracteres'),

    body('pais')
        .notEmpty().withMessage('El país del cliente es obligatorio')
        .bail()
        .isString().withMessage('El país debe ser un texto')
        .bail()
        .trim()
        .isLength({ max: 100 })
        .withMessage('El país no puede superar los 100 caracteres'),

    body('activo')
        .optional()
        .isBoolean()
        .withMessage('El estado del cliente debe ser un valor booleano')
        .toBoolean(),

    validateRequest
];

// Validación para actualizar un cliente.
const updateClienteValidator = [

    body('cuilCuit')
        .optional()
        .isString().withMessage('El CUIL/CUIT debe ser un texto')
        .bail()
        .trim()
        .notEmpty().withMessage('El CUIL/CUIT no puede estar vacío')
        .bail()
        .isLength({ max: 13 })
        .withMessage('El CUIL/CUIT no puede superar los 13 caracteres'),

    body('nombre')
        .optional()
        .isString().withMessage('El nombre debe ser un texto')
        .bail()
        .trim()
        .notEmpty().withMessage('El nombre no puede estar vacío')
        .bail()
        .isLength({ max: 100 })
        .withMessage('El nombre no puede superar los 100 caracteres'),

    body('apellido')
        .optional({ nullable: true })
        .isString().withMessage('El apellido debe ser un texto')
        .bail()
        .trim()
        .notEmpty().withMessage('El apellido no puede estar vacío')
        .bail()
        .isLength({ max: 100 })
        .withMessage('El apellido no puede superar los 100 caracteres'),

    body('empresa')
        .optional({ nullable: true })
        .isString().withMessage('La empresa debe ser un texto')
        .bail()
        .trim()
        .notEmpty().withMessage('La empresa no puede estar vacía')
        .bail()
        .isLength({ max: 100 })
        .withMessage('La empresa no puede superar los 100 caracteres'),

    body('telefono')
        .optional()
        .isString().withMessage('El teléfono debe ser un texto')
        .bail()
        .trim()
        .notEmpty().withMessage('El teléfono no puede estar vacío')
        .bail()
        .isLength({ max: 30 })
        .withMessage('El teléfono no puede superar los 30 caracteres'),

    body('email')
        .optional()
        .isEmail().withMessage('El email no es válido')
        .bail()
        .normalizeEmail()
        .isLength({ max: 100 })
        .withMessage('El email no puede superar los 100 caracteres'),

    body('direccion')
        .optional()
        .isString().withMessage('La dirección debe ser un texto')
        .bail()
        .trim()
        .notEmpty().withMessage('La dirección no puede estar vacía')
        .bail()
        .isLength({ max: 150 })
        .withMessage('La dirección no puede superar los 150 caracteres'),

    body('ciudad')
        .optional()
        .isString().withMessage('La ciudad debe ser un texto')
        .bail()
        .trim()
        .notEmpty().withMessage('La ciudad no puede estar vacía')
        .bail()
        .isLength({ max: 80 })
        .withMessage('La ciudad no puede superar los 80 caracteres'),

    body('codigoPostal')
        .optional()
        .isString().withMessage('El código postal debe ser un texto')
        .bail()
        .trim()
        .notEmpty().withMessage('El código postal no puede estar vacío')
        .bail()
        .isLength({ max: 10 })
        .withMessage('El código postal no puede superar los 10 caracteres'),

    body('DNI')
        .optional()
        .isString().withMessage('El DNI debe ser un texto')
        .bail()
        .trim()
        .notEmpty().withMessage('El DNI no puede estar vacío')
        .bail()
        .isLength({ max: 15 })
        .withMessage('El DNI no puede superar los 15 caracteres'),

    body('razonSocial')
        .optional({ nullable: true })
        .isString().withMessage('La razón social debe ser un texto')
        .bail()
        .trim()
        .notEmpty().withMessage('La razón social no puede estar vacía')
        .bail()
        .isLength({ max: 200 })
        .withMessage('La razón social no puede superar los 200 caracteres'),

    body('saldoCuentaCorriente')
        .optional()
        .isFloat({
            min: -9999999999.99,
            max: 9999999999.99
        })
        .withMessage('El saldo de cuenta corriente no es válido')
        .toFloat(),

    body('limiteCredito')
        .optional()
        .isFloat({
            min: 0,
            max: 9999999999.99
        })
        .withMessage('El límite de crédito debe ser mayor o igual a 0')
        .toFloat(),

    body('provincia')
        .optional()
        .isString().withMessage('La provincia debe ser un texto')
        .bail()
        .trim()
        .notEmpty().withMessage('La provincia no puede estar vacía')
        .bail()
        .isLength({ max: 100 })
        .withMessage('La provincia no puede superar los 100 caracteres'),

    body('pais')
        .optional()
        .isString().withMessage('El país debe ser un texto')
        .bail()
        .trim()
        .notEmpty().withMessage('El país no puede estar vacío')
        .bail()
        .isLength({ max: 100 })
        .withMessage('El país no puede superar los 100 caracteres'),

    body('activo')
        .optional()
        .isBoolean()
        .withMessage('El estado del cliente debe ser un valor booleano')
        .toBoolean(),

    // Evitar actualizaciones vacías.
    body().custom((_, { req }) => {
        if (
            !req.body ||
            Object.keys(req.body).length === 0
        ) {
            throw new Error(
                'Debe enviar al menos un campo para actualizar'
            );
        }

        return true;
    }),

    validateRequest
];

// Validación del ID de cliente.
const obtenerIDClienteValidator = [
    param('id')
        .isInt({ gt: 0 })
        .withMessage('El ID del cliente debe ser un entero positivo')
        .toInt(),

    validateRequest
];

// Validación para buscar clientes por nombre.
const obtenerPorNombreValidator = [
    param('nombre')
        .isString()
        .withMessage('El nombre debe ser un texto')
        .bail()
        .trim()
        .notEmpty()
        .withMessage('El nombre es obligatorio')
        .bail()
        .isLength({ max: 100 })
        .withMessage('El nombre no puede superar los 100 caracteres'),

    validateRequest
];

// Validación para buscar clientes por apellido.
const obtenerPorApellidoValidator = [
    param('apellido')
        .isString()
        .withMessage('El apellido debe ser un texto')
        .bail()
        .trim()
        .notEmpty()
        .withMessage('El apellido es obligatorio')
        .bail()
        .isLength({ max: 100 })
        .withMessage('El apellido no puede superar los 100 caracteres'),

    validateRequest
];

// Validación para buscar clientes por empresa.
const obtenerPorEmpresaValidator = [
    param('empresa')
        .isString()
        .withMessage('La empresa debe ser un texto')
        .bail()
        .trim()
        .notEmpty()
        .withMessage('La empresa es obligatoria')
        .bail()
        .isLength({ max: 100 })
        .withMessage('La empresa no puede superar los 100 caracteres'),

    validateRequest
];

// Validación para buscar clientes por CUIL/CUIT.
const obtenerPorCuilCuitValidator = [
    param('cuilCuit')
        .isString()
        .withMessage('El CUIL/CUIT debe ser un texto')
        .bail()
        .trim()
        .notEmpty()
        .withMessage('El CUIL/CUIT es obligatorio')
        .bail()
        .isLength({ max: 13 })
        .withMessage('El CUIL/CUIT no puede superar los 13 caracteres'),

    validateRequest
];

// Validación para buscar clientes por ciudad.
const obtenerPorCiudadValidator = [
    param('ciudad')
        .isString()
        .withMessage('La ciudad debe ser un texto')
        .bail()
        .trim()
        .notEmpty()
        .withMessage('La ciudad es obligatoria')
        .bail()
        .isLength({ max: 80 })
        .withMessage('La ciudad no puede superar los 80 caracteres'),

    validateRequest
];

// Validación para buscar clientes por provincia.
const obtenerPorProvinciaValidator = [
    param('provincia')
        .isString()
        .withMessage('La provincia debe ser un texto')
        .bail()
        .trim()
        .notEmpty()
        .withMessage('La provincia es obligatoria')
        .bail()
        .isLength({ max: 100 })
        .withMessage('La provincia no puede superar los 100 caracteres'),

    validateRequest
];

export {
    createClienteValidator,
    updateClienteValidator,
    obtenerIDClienteValidator,
    obtenerPorNombreValidator,
    obtenerPorApellidoValidator,
    obtenerPorEmpresaValidator,
    obtenerPorCuilCuitValidator,
    obtenerPorCiudadValidator,
    obtenerPorProvinciaValidator
};
