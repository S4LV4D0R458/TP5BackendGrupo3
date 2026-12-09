import { body, param, validationResult } from 'express-validator';
import type { Request, Response, NextFunction } from 'express';
import { HttpError} from '../utils/http.js';

// ##########################################
// MIDDLEWARE PARA PROCESAR ERRORES
// ##########################################

const validarResultado = (req: Request, res: Response, next: NextFunction) => {

    const errores = validationResult(req);

    if (!errores.isEmpty()) {
        return next(
            new HttpError(
                400,
                errores.array().map(error => error.msg).join(', ')
            )
        );
    }

    next();
};

// ##########################################
// VALIDAR FACTURA PARA CREAR
// ##########################################

const validarFactura = [

    body('tipoComprobante')
        .isString().withMessage('El tipo de comprobante debe ser texto')
        .trim()
        .notEmpty().withMessage('El tipo de comprobante es obligatorio'),

    body('puntoVenta')
        .isInt({ min: 1 }).withMessage('El punto de venta debe ser un entero positivo')
        .toInt(),

    body('numeroComprobante')
        .isString().withMessage('El número de comprobante debe ser texto')
        .trim()
        .notEmpty().withMessage('El número de comprobante es obligatorio'),

    body('fechaEmision')
        .isISO8601().withMessage('La fecha de emisión no es válida'),

    body('CAE')
        .isString().withMessage('El CAE debe ser texto')
        .trim()
        .notEmpty().withMessage('El CAE es obligatorio'),

    body('vencimientoCAE')
        .isISO8601().withMessage('La fecha de vencimiento del CAE no es válida'),

    body('ventaId')
        .isInt({ min: 1 }).withMessage('El ID de venta debe ser un entero positivo')
        .toInt(),

    validarResultado
];

// ##########################################
// VALIDAR FACTURA PARA ACTUALIZAR
// ##########################################

const validarFacturaParcial = [

    body('tipoComprobante')
        .isString().withMessage('El tipo de comprobante debe ser texto')
        .trim()
        .notEmpty().withMessage('El tipo de comprobante es obligatorio'),

    body('puntoVenta')
        .isInt({ min: 1 }).withMessage('El punto de venta debe ser un entero positivo')
        .toInt(),

    body('numeroComprobante')
        .isString().withMessage('El número de comprobante debe ser texto')
        .trim()
        .notEmpty().withMessage('El número de comprobante es obligatorio'),

    body('fechaEmision')
        // ISO8601: Estándar representado numéricamente en fecha, hora e intervalo de tiempo
        .isISO8601().withMessage('La fecha de emisión no es válida'),

    body('ventaId')
        .isInt({ min: 1 }).withMessage('El ID de venta debe ser un entero positivo')
        .toInt(),
    validarResultado
];

// ##########################################
// VALIDAR ID DE FACTURA
// ##########################################

const obtenerIDValidator = [

    param('id')
        .isInt({ min: 1 }).withMessage('El ID de factura debe ser un entero positivo'),
    validarResultado
];

// ##########################################
// VALIDAR NÚMERO DE COMPROBANTE
// ##########################################

const obtenerNumeroValidator = [

    param('numeroComprobante')
        .isString().withMessage('El número de comprobante debe ser texto')
        .trim()
        .notEmpty().withMessage('El número de comprobante es obligatorio'),
    validarResultado
];

// ##########################################
// VALIDAR ID DE VENTA
// ##########################################

const obtenerVentaIDValidator = [

    param('ventaId')
        .isInt({ min: 1 }).withMessage('El ID de venta debe ser un entero positivo'),

    validarResultado
];

// ##########################################
// EXPORTAR VALIDADORES
// ##########################################

export {
    validarFactura,
    validarFacturaParcial,
    obtenerIDValidator,
    obtenerNumeroValidator,
    obtenerVentaIDValidator
};