import { body, param } from 'express-validator';
import { validateRequest } from '../middlewares/validateRequest.js';


export const validarCliente = [
    body('nombre')
        .notEmpty().withMessage('El nombre es obligatorio')
        .isString().withMessage('El nombre debe ser un texto')
        .isLength({ min: 2, max: 100 })
        .withMessage('El nombre debe tener entre 2 y 100 caracteres'),

    body('apellido')
        .optional({ nullable: true })
        .isString().withMessage('El apellido debe ser un texto')
        .isLength({ max: 100 }).withMessage('El apellido no debe superar los 100 caracteres'),

    body('empresa')
        .optional({ nullable: true })
        .isString().withMessage('La empresa debe ser un texto')
        .isLength({ max: 100 }).withMessage('La empresa no debe superar los 100 caracteres'),

    body('telefono')
        .optional({ nullable: true })
        .isMobilePhone('any')
        .withMessage('El teléfono no es válido')
        .isLength({ max: 30 }).withMessage('El teléfono no debe superar los 30 caracteres'),

    body('email')
        .optional({ nullable: true })
        .isEmail().withMessage('El email no es válido')
        .isLength({ max: 100 }).withMessage('El email no debe superar los 100 caracteres'),

    body('direccion')
        .optional({ nullable: true })
        .isString().withMessage('La dirección debe ser un texto')
        .isLength({ max: 150 }).withMessage('La dirección no debe superar los 150 caracteres'),

    body('ciudad')
        .optional({ nullable: true })
        .isString().withMessage('La ciudad debe ser un texto')
        .isLength({ max: 80 }).withMessage('La ciudad no debe superar los 80 caracteres'),

    body('codigoPostal')
        .optional({nullable: true})
        .isString().withMessage('Codigo postal no válido')
        .isLength({ max: 10 }).withMessage('El código postal no debe superar los 10 caracteres'),

    body('cuilCuit')
        .optional({ nullable: true })
        .isString().withMessage('El CUIT/CUIL debe ser un texto')
        .isLength({ max: 13 }).withMessage('El CUIT/CUIL no debe superar los 13 caracteres'),

    body('DNI')
        .optional({ nullable: true })
        .isString().withMessage('El DNI debe ser un texto')
        .isLength({ max: 15 }).withMessage('El DNI no debe superar los 15 caracteres'),

    body('razonSocial')
        .optional({ nullable: true })
        .isString().withMessage('La razón social debe ser un texto')
        .isLength({ max: 200 }).withMessage('La razón social no debe superar los 200 caracteres'),

    body('saldoCuentaCorriente')
        .optional({ nullable: true })
        .isFloat().withMessage('El saldo de cuenta corriente debe ser un número válido'),

    body('limiteCredito')
        .optional({ nullable: true })
        .isFloat().withMessage('El límite de crédito debe ser un número válido'),

    body('provincia')
        .optional({ nullable: true })
        .isString().withMessage('La provincia debe ser un texto')
        .isLength({ max: 100 }).withMessage('La provincia no debe superar los 100 caracteres'),

    body('pais')
        .optional({ nullable: true })
        .isString().withMessage('El país debe ser un texto')
        .isLength({ max: 100 }).withMessage('El país no debe superar los 100 caracteres'),

    body('activo')
        .optional()
        .isBoolean().withMessage('El campo activo debe ser verdadero o falso'),

    validateRequest
];

export const obtenerIDValidator = [
    param('id')
    .isInt({ gt: 0 }).withMessage('El ID en la URL debe ser un número entero válido'),
    validateRequest
];

export const obtenerCuilCuitValidator = [
    param('cuilCuit')
        .notEmpty().withMessage('El CUIT/CUIL es obligatorio')
        .isLength({ max: 13 }).withMessage('El CUIT/CUIL no debe superar los 13 caracteres'),
    validateRequest
];

export const obtenerDNIValidator = [
    param('DNI')
        .notEmpty().withMessage('El DNI es obligatorio')
        .isLength({ max: 15 }).withMessage('El DNI no debe superar los 15 caracteres'),
    validateRequest
];

export const obtenerEmailValidator = [
    param('email')
        .notEmpty().withMessage('El email es obligatorio')
        .isEmail().withMessage('El email no es válido')
        .isLength({ max: 100 }).withMessage('El email no debe superar los 100 caracteres'),
    validateRequest
];