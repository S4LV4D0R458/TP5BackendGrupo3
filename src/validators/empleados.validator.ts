
import { body, param } from 'express-validator';
import { validateRequest } from '../middlewares/validateRequest.js';

// Validación para crear un empleado.
const createEmpleadoValidator = [

    body('nombre')
        .notEmpty().withMessage('El nombre del empleado es obligatorio')
        .bail()
        .isString().withMessage('El nombre debe ser un texto')
        .bail()
        .trim()
        .isLength({ max: 100 })
        .withMessage('El nombre no puede superar los 100 caracteres'),

    body('apellido')
        .notEmpty().withMessage('El apellido del empleado es obligatorio')
        .bail()
        .isString().withMessage('El apellido debe ser un texto')
        .bail()
        .trim()
        .isLength({ max: 100 })
        .withMessage('El apellido no puede superar los 100 caracteres'),

    body('cargo')
        .notEmpty().withMessage('El cargo del empleado es obligatorio')
        .bail()
        .isString().withMessage('El cargo debe ser un texto')
        .bail()
        .trim()
        .isLength({ max: 80 })
        .withMessage('El cargo no puede superar los 80 caracteres'),

    body('email')
        .notEmpty().withMessage('El email del empleado es obligatorio')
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

    body('telefono')
        .notEmpty().withMessage('El teléfono del empleado es obligatorio')
        .bail()
        .isString().withMessage('El teléfono debe ser un texto')
        .bail()
        .trim()
        .isLength({ max: 30 })
        .withMessage('El teléfono no puede superar los 30 caracteres'),

    body('DNI')
        .notEmpty().withMessage('El DNI del empleado es obligatorio')
        .bail()
        .isString().withMessage('El DNI debe ser un texto')
        .bail()
        .trim()
        .isLength({ max: 15 })
        .withMessage('El DNI no puede superar los 15 caracteres'),

    body('direccion')
        .notEmpty().withMessage('La dirección del empleado es obligatoria')
        .bail()
        .isString().withMessage('La dirección debe ser un texto')
        .bail()
        .trim()
        .isLength({ max: 100 })
        .withMessage('La dirección no puede superar los 100 caracteres'),

    body('provincia')
        .notEmpty().withMessage('La provincia del empleado es obligatoria')
        .bail()
        .isString().withMessage('La provincia debe ser un texto')
        .bail()
        .trim()
        .isLength({ max: 50 })
        .withMessage('La provincia no puede superar los 50 caracteres'),

    body('salario')
        .optional()
        .isFloat({ min: 0 })
        .withMessage('El salario debe ser mayor o igual a 0')
        .toFloat(),

    body('edad')
        .notEmpty().withMessage('La edad del empleado es obligatoria')
        .bail()
        .isInt({ min: 18 })
        .withMessage('La edad debe ser un entero mayor o igual a 18')
        .toInt(),

    body('cuil')
        .notEmpty().withMessage('El CUIL del empleado es obligatorio')
        .bail()
        .isString().withMessage('El CUIL debe ser un texto')
        .bail()
        .trim()
        .isLength({ max: 20 })
        .withMessage('El CUIL no puede superar los 20 caracteres'),

    body('fecha_ingreso')
        .notEmpty().withMessage('La fecha de ingreso es obligatoria')
        .bail()
        .isISO8601()
        .withMessage('La fecha de ingreso no es válida')
        .toDate(),

    body('activo')
        .optional()
        .isBoolean()
        .withMessage('El estado del empleado debe ser un valor booleano')
        .toBoolean(),

    validateRequest
];

// Validación para actualizar un empleado.
const updateEmpleadoValidator = [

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
        .optional()
        .isString().withMessage('El apellido debe ser un texto')
        .bail()
        .trim()
        .notEmpty().withMessage('El apellido no puede estar vacío')
        .bail()
        .isLength({ max: 100 })
        .withMessage('El apellido no puede superar los 100 caracteres'),

    body('cargo')
        .optional()
        .isString().withMessage('El cargo debe ser un texto')
        .bail()
        .trim()
        .notEmpty().withMessage('El cargo no puede estar vacío')
        .bail()
        .isLength({ max: 80 })
        .withMessage('El cargo no puede superar los 80 caracteres'),

    body('email')
        .optional()
        .isEmail().withMessage('El email no es válido')
        .bail()
        .normalizeEmail()
        .isLength({ max: 100 })
        .withMessage('El email no puede superar los 100 caracteres'),

    body('telefono')
        .optional()
        .isString().withMessage('El teléfono debe ser un texto')
        .bail()
        .trim()
        .notEmpty().withMessage('El teléfono no puede estar vacío')
        .bail()
        .isLength({ max: 30 })
        .withMessage('El teléfono no puede superar los 30 caracteres'),

    body('DNI')
        .optional()
        .isString().withMessage('El DNI debe ser un texto')
        .bail()
        .trim()
        .notEmpty().withMessage('El DNI no puede estar vacío')
        .bail()
        .isLength({ max: 15 })
        .withMessage('El DNI no puede superar los 15 caracteres'),

    body('direccion')
        .optional()
        .isString().withMessage('La dirección debe ser un texto')
        .bail()
        .trim()
        .notEmpty().withMessage('La dirección no puede estar vacía')
        .bail()
        .isLength({ max: 100 })
        .withMessage('La dirección no puede superar los 100 caracteres'),

    body('provincia')
        .optional()
        .isString().withMessage('La provincia debe ser un texto')
        .bail()
        .trim()
        .notEmpty().withMessage('La provincia no puede estar vacía')
        .bail()
        .isLength({ max: 50 })
        .withMessage('La provincia no puede superar los 50 caracteres'),

    body('salario')
        .optional()
        .isFloat({ min: 0 })
        .withMessage('El salario debe ser mayor o igual a 0')
        .toFloat(),

    body('edad')
        .optional()
        .isInt({ min: 18 })
        .withMessage('La edad debe ser un entero mayor o igual a 18')
        .toInt(),

    body('cuil')
        .optional()
        .isString().withMessage('El CUIL debe ser un texto')
        .bail()
        .trim()
        .notEmpty().withMessage('El CUIL no puede estar vacío')
        .bail()
        .isLength({ max: 20 })
        .withMessage('El CUIL no puede superar los 20 caracteres'),

    body('fecha_ingreso')
        .optional()
        .isISO8601()
        .withMessage('La fecha de ingreso no es válida')
        .toDate(),

    body('activo')
        .optional()
        .isBoolean()
        .withMessage('El estado del empleado debe ser un valor booleano')
        .toBoolean(),

    // Evitar actualizaciones vacías.
    body().custom((_, { req }) => {
        if (Object.keys(req.body).length === 0) {
            throw new Error('Debe enviar al menos un campo para actualizar');
        }

        return true;
    }),

    validateRequest
];

// Validación del ID de empleado.
const obtenerIDEmpleadoValidator = [
    param('id')
        .isInt({ gt: 0 })
        .withMessage('El ID del empleado debe ser un entero positivo')
        .toInt(),

    validateRequest
];

// Validación para buscar empleados por nombre.
const obtenerPorNombreValidator = [
    param('nombre')
        .isString()
        .withMessage('El nombre debe ser un texto')
        .bail()
        .trim()
        .notEmpty()
        .withMessage('El nombre es obligatorio'),

    validateRequest
];

// Validación para buscar empleados por apellido.
const obtenerPorApellidoValidator = [
    param('apellido')
        .isString()
        .withMessage('El apellido debe ser un texto')
        .bail()
        .trim()
        .notEmpty()
        .withMessage('El apellido es obligatorio'),

    validateRequest
];

// Validación para buscar empleados por cargo.
const obtenerPorCargoValidator = [
    param('cargo')
        .isString()
        .withMessage('El cargo debe ser un texto')
        .bail()
        .trim()
        .notEmpty()
        .withMessage('El cargo es obligatorio'),

    validateRequest
];

export {
    createEmpleadoValidator,
    updateEmpleadoValidator,
    obtenerIDEmpleadoValidator,
    obtenerPorNombreValidator,
    obtenerPorApellidoValidator,
    obtenerPorCargoValidator
};
