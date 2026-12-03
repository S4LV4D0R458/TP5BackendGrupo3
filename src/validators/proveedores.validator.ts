
// validators/proveedores.validator.ts

import { body, param } from 'express-validator';
import { validateRequest } from '../middlewares/validateRequest.js';

// CAMPOS DE TEXTO

const validarNombre = body('nombre')
  .isString().withMessage('El nombre debe ser un texto')
  .bail()
  .trim()
  .notEmpty().withMessage('El nombre es obligatorio')
  .bail()
  .isLength({ min: 2, max: 100 })
  .withMessage('El nombre debe tener entre 2 y 100 caracteres');

const validarContacto = body('contacto')
  .isString().withMessage('El contacto debe ser un texto')
  .bail()
  .trim()
  .notEmpty().withMessage('El contacto es obligatorio')
  .bail()
  .isLength({ max: 100 })
  .withMessage('El contacto no puede superar los 100 caracteres');

const validarTelefono = body('telefono')
  .isString().withMessage('El teléfono debe ser un texto')
  .bail()
  .trim()
  .notEmpty().withMessage('El teléfono es obligatorio')
  .bail()
  .matches(/^[0-9+()\s.-]+$/)
  .withMessage('El teléfono contiene caracteres no válidos')
  .bail()
  .isLength({ max: 30 })
  .withMessage('El teléfono no puede superar los 30 caracteres');

const validarEmail = body('email')
  .isString().withMessage('El email debe ser un texto')
  .bail()
  .trim()
  .notEmpty().withMessage('El email es obligatorio')
  .bail()
  .isEmail().withMessage('El email no es válido')
  .bail()
  .isLength({ max: 100 })
  .withMessage('El email no puede superar los 100 caracteres');

const validarDireccion = body('direccion')
  .isString().withMessage('La dirección debe ser un texto')
  .bail()
  .trim()
  .notEmpty().withMessage('La dirección es obligatoria')
  .bail()
  .isLength({ max: 150 })
  .withMessage('La dirección no puede superar los 150 caracteres');

const validarCiudad = body('ciudad')
  .isString().withMessage('La ciudad debe ser un texto')
  .bail()
  .trim()
  .notEmpty().withMessage('La ciudad es obligatoria')
  .bail()
  .isLength({ max: 80 })
  .withMessage('La ciudad no puede superar los 80 caracteres');


// CAMPOS NUEVOS
const validarCuit = body('cuit')
  .isString().withMessage('El CUIT debe ser un texto')
  .bail()
  .trim()
  .matches(/^(?:\d{2}-\d{8}-\d|\d{11})$/)
  .withMessage('El CUIT debe tener un formato válido')
  .bail()
  .isLength({ max: 13 })
  .withMessage('El CUIT no puede superar los 13 caracteres');

const validarProvincia = body('provincia')
  .isString().withMessage('La provincia debe ser un texto')
  .bail()
  .trim()
  .notEmpty().withMessage('La provincia es obligatoria')
  .bail()
  .isLength({ max: 80 })
  .withMessage('La provincia no puede superar los 80 caracteres');

const validarPais = body('pais')
  .isString().withMessage('El país debe ser un texto')
  .bail()
  .trim()
  .notEmpty().withMessage('El país es obligatorio')
  .bail()
  .isLength({ max: 80 })
  .withMessage('El país no puede superar los 80 caracteres');

const validarCodigoPostal = body('codigoPostal')
  .isString().withMessage('El código postal debe ser un texto')
  .bail()
  .trim()
  .notEmpty().withMessage('El código postal es obligatorio')
  .bail()
  .isLength({ max: 10 })
  .withMessage('El código postal no puede superar los 10 caracteres');

const validarNotas = body('notas')
  .optional({ nullable: true })
  .isString().withMessage('Las notas deben ser un texto')
  .bail()
  .isLength({ max: 200 })
  .withMessage('Las notas no pueden superar los 200 caracteres');

const validarCondicionFiscal = body('condicionFiscal')
  .isString().withMessage('La condición fiscal debe ser un texto')
  .bail()
  .trim()
  .notEmpty().withMessage('La condición fiscal no puede estar vacía')
  .bail()
  .isLength({ max: 50 })
  .withMessage('La condición fiscal no puede superar los 50 caracteres');

// CAMPOS NUMÉRICOS Y BOOLEANOS
const validarPlazoEntrega = body('plazoEntrega')
  .isInt({ min: 0 })
  .withMessage('El plazo de entrega debe ser un entero no negativo')
  .toInt();

const validarDiasEntrega = body('diasEntrega')
  .isInt({ min: 0 })
  .withMessage('Los días de entrega deben ser un entero no negativo')
  .toInt();

const validarActivo = body('activo')
  .optional()
  .isBoolean()
  .withMessage('El campo activo debe ser verdadero o falso')
  .toBoolean();


// VALIDADORES DE CREACIÓN
export const validarProveedores = [
  validarNombre,
  validarContacto,
  validarTelefono,
  validarEmail,
  validarDireccion,
  validarCiudad,
  validarCuit,
  validarProvincia,
  validarPais,
  validarCodigoPostal,
  validarPlazoEntrega,
  validarDiasEntrega,
  validarNotas,
  validarCondicionFiscal,
  validarActivo,
  validateRequest
];

// VALIDADORES DE ACTUALIZACIÓN
export const validarActualizacionProveedor = [
  validarNombre.optional(),
  validarContacto.optional(),
  validarTelefono.optional(),
  validarEmail.optional(),
  validarDireccion.optional(),
  validarCiudad.optional(),
  validarCuit.optional(),
  validarProvincia.optional(),
  validarPais.optional(),
  validarCodigoPostal.optional(),
  validarPlazoEntrega.optional(),
  validarDiasEntrega.optional(),
  validarNotas,
  validarCondicionFiscal.optional(),
  validarActivo,
  validateRequest
];


// VALIDAR ID
export const obtenerIDValidator = [
  param('id')
    .isInt({ gt: 0 })
    .withMessage('El ID en la URL debe ser un número entero válido')
    .toInt(),
  validateRequest
];
