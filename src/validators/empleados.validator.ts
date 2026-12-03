
import { body, param } from 'express-validator';
import { validateRequest } from '../middlewares/validateRequest.js';

export const validarEmpleado = [

    body('nombre')
        .notEmpty().withMessage('El nombre es obligatorio')
        .isString().withMessage('El nombre debe ser un texto')
        .isLength({ min: 2, max: 100 })
        .withMessage('El nombre debe tener entre 2 y 100 caracteres'),

    body('apellido')
        .notEmpty().withMessage('El apellido es obligatorio')
        .isString().withMessage('El apellido debe ser un texto')
        .isLength({ min: 2, max: 100 })
        .withMessage('El apellido debe tener entre 2 y 100 caracteres'),

    body('cargo')
        .notEmpty().withMessage('El cargo es obligatorio')
        .isString().withMessage('El cargo debe ser un texto')
        .isLength({ max: 80 })
        .withMessage('El cargo no puede superar los 80 caracteres'),

    body('email')
        .notEmpty().withMessage('El email es obligatorio')
        .isEmail().withMessage('El email no es válido')
        .isLength({ max: 100 })
        .withMessage('El email no puede superar los 100 caracteres'),

    body('telefono')
        .notEmpty().withMessage('El teléfono es obligatorio')
        .isString().withMessage('El teléfono debe ser un texto')
        .isLength({ max: 30 })
        .withMessage('El teléfono no puede superar los 30 caracteres'),

    body('DNI')
        .notEmpty().withMessage('El DNI es obligatorio')
        .isString().withMessage('El DNI debe ser un texto')
        .isLength({ max: 15 })
        .withMessage('El DNI no puede superar los 15 caracteres'),

    body('direccion')
        .notEmpty().withMessage('La dirección es obligatoria')
        .isString().withMessage('La dirección debe ser un texto')
        .isLength({ max: 100 })
        .withMessage('La dirección no puede superar los 100 caracteres'),

    body('provincia')
        .notEmpty().withMessage('La provincia es obligatoria')
        .isString().withMessage('La provincia debe ser un texto')
        .isLength({ max: 50 })
        .withMessage('La provincia no puede superar los 50 caracteres'),

    body('salario')
        .optional()
        .matches(/^\d{1,10}(\.\d{1,2})?$/)
        .withMessage('El salario debe ser un importe positivo con hasta dos decimales'),

    body('edad')
        .notEmpty().withMessage('La edad es obligatoria')
        .isInt({ min: 1 })
        .withMessage('La edad debe ser un número entero positivo'),

    body('cuil')
        .notEmpty().withMessage('El CUIL es obligatorio')
        .isString().withMessage('El CUIL debe ser un texto')
        .isLength({ max: 20 })
        .withMessage('El CUIL no puede superar los 20 caracteres'),

    body('fecha_ingreso')
        .notEmpty().withMessage('La fecha de ingreso es obligatoria')
        .isISO8601().withMessage('La fecha de ingreso debe tener un formato válido'),

    body('activo')
        .optional()
        .isBoolean().withMessage('El campo activo debe ser booleano'),

    validateRequest
];

export const validarEmpleadoParcial = [

    body('nombre')
        .optional()
        .isString().withMessage('El nombre debe ser un texto')
        .notEmpty().withMessage('El nombre no puede estar vacío')
        .isLength({ min: 2, max: 100 })
        .withMessage('El nombre debe tener entre 2 y 100 caracteres'),

    body('apellido')
        .optional()
        .isString().withMessage('El apellido debe ser un texto')
        .notEmpty().withMessage('El apellido no puede estar vacío')
        .isLength({ min: 2, max: 100 })
        .withMessage('El apellido debe tener entre 2 y 100 caracteres'),

    body('cargo')
        .optional()
        .isString().withMessage('El cargo debe ser un texto')
        .notEmpty().withMessage('El cargo no puede estar vacío')
        .isLength({ max: 80 })
        .withMessage('El cargo no puede superar los 80 caracteres'),

    body('email')
        .optional()
        .isEmail().withMessage('El email no es válido')
        .isLength({ max: 100 })
        .withMessage('El email no puede superar los 100 caracteres'),

    body('telefono')
        .optional()
        .isString().withMessage('El teléfono debe ser un texto')
        .notEmpty().withMessage('El teléfono no puede estar vacío')
        .isLength({ max: 30 })
        .withMessage('El teléfono no puede superar los 30 caracteres'),

    body('DNI')
        .optional()
        .isString().withMessage('El DNI debe ser un texto')
        .notEmpty().withMessage('El DNI no puede estar vacío')
        .isLength({ max: 15 })
        .withMessage('El DNI no puede superar los 15 caracteres'),

    body('direccion')
        .optional()
        .isString().withMessage('La dirección debe ser un texto')
        .notEmpty().withMessage('La dirección no puede estar vacía')
        .isLength({ max: 100 })
        .withMessage('La dirección no puede superar los 100 caracteres'),

    body('provincia')
        .optional()
        .isString().withMessage('La provincia debe ser un texto')
        .notEmpty().withMessage('La provincia no puede estar vacía')
        .isLength({ max: 50 })
        .withMessage('La provincia no puede superar los 50 caracteres'),

    body('salario')
        .optional()
        .matches(/^\d{1,10}(\.\d{1,2})?$/)
        .withMessage('El salario debe ser un importe positivo con hasta dos decimales'),

    body('edad')
        .optional()
        .isInt({ min: 1 })
        .withMessage('La edad debe ser un número entero positivo'),

    body('cuil')
        .optional()
        .isString().withMessage('El CUIL debe ser un texto')
        .notEmpty().withMessage('El CUIL no puede estar vacío')
        .isLength({ max: 20 })
        .withMessage('El CUIL no puede superar los 20 caracteres'),

    body('fecha_ingreso')
        .optional()
        .isISO8601().withMessage('La fecha de ingreso debe tener un formato válido'),

    body('activo')
        .optional()
        .isBoolean().withMessage('El campo activo debe ser booleano'),

    validateRequest
];

export const obtenerIDValidator = [
    param('id')
        .isInt({ gt: 0 })
        .withMessage('El ID en la URL debe ser un número entero válido'),

    validateRequest
];
