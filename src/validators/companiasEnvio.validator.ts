import { body, param } from 'express-validator';
import { validateRequest } from '../middlewares/validateRequest.js';

export const validarCompaniaEnvio = [

    body('nombre')
        .notEmpty()
        .withMessage('El nombre de la compañía es obligatorio')
        .bail()
        .isString()
        .withMessage('El nombre debe ser un texto')
        .bail()
        .trim()
        .isLength({ min: 2, max: 100 })
        .withMessage('El nombre debe tener entre 2 y 100 caracteres'),

    body('telefono')
        .notEmpty()
        .withMessage('El teléfono es obligatorio')
        .bail()
        .isString()
        .withMessage('El teléfono debe ser un texto')
        .bail()
        .isMobilePhone('any')
        .withMessage('El teléfono no es válido')
        .isLength({ min: 7, max: 30 })
        .withMessage('El teléfono debe tener entre 7 y 30 caracteres'),
    body('email')
        .optional({ nullable: true })
        .isEmail()
        .withMessage('El email no es válido'),
    
    body('codigoPostal')
        .notEmpty()
        .withMessage('El código postal es obligatorio')
        .bail()
        .isString()
        .withMessage('El código postal debe ser un texto')
        .bail()
        .trim()
        .isLength({ min: 1, max: 10 })
        .withMessage('El código postal debe tener entre 1 y 10 caracteres'),
    
    body('razonSocial')
        .notEmpty()
        .withMessage('La razón social es obligatoria')
        .bail()
        .isString()
        .withMessage('La razón social debe ser un texto')
        .bail()
        .isLength({ min: 2, max: 100 })
        .withMessage('La razón social debe tener entre 2 y 100 caracteres'),

    body('ciudad')
        .notEmpty()
        .withMessage('La ciudad es obligatoria')
        .bail()
        .isString()
        .withMessage('La ciudad debe ser un texto')
        .bail()
        .trim()
        .isLength({ min: 2, max: 80 })
        .withMessage('La ciudad debe tener entre 2 y 80 caracteres'),

    body('direccion')
        .notEmpty()
        .withMessage('La dirección es obligatoria')
        .bail()
        .isString()
        .withMessage('La dirección debe ser un texto')
        .bail()
        .trim()
        .isLength({ min: 2, max: 150 })
        .withMessage('La dirección debe tener entre 2 y 150 caracteres'),
    
    body('imagen')
        .notEmpty()
        .withMessage('La imagen es obligatoria')
        .bail()
        .isString()
        .withMessage('La imagen debe ser un texto')
        .bail()
        .trim()
        .isLength({ min: 2, max: 200 })
        .withMessage('La imagen debe tener entre 2 y 200 caracteres'),
        
    validateRequest
];

export const obtenerIDValidator = [
    param('id')
    .isInt({ gt: 0 }).withMessage('El ID en la URL debe ser un número entero válido'),
    validateRequest
];