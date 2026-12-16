
import { body, param, query } from 'express-validator';
import { EstadoPedido } from '../generated/prisma/client.js';
import { validateRequest } from '../middlewares/validateRequest.js';

// Estados permitidos para un pedido.
const estadosPedido = Object.values(EstadoPedido);

const fechaFinParaComparar = (fecha: string): Date => {
    const limite = new Date(fecha);

    if (/^\d{4}-\d{2}-\d{2}$/.test(fecha)) {
        limite.setUTCHours(23, 59, 59, 999);
    }

    return limite;
};

// Validación para crear un pedido.
const createPedidoValidator = [

    body('clienteId')
        .notEmpty().withMessage('El cliente del pedido es obligatorio')
        .bail()
        .isInt({ gt: 0 })
        .withMessage('El ID del cliente debe ser un entero positivo')
        .toInt(),

    body('empleadoId')
        .notEmpty().withMessage('El empleado del pedido es obligatorio')
        .bail()
        .isInt({ gt: 0 })
        .withMessage('El ID del empleado debe ser un entero positivo')
        .toInt(),

    body('companiaEnvioId')
        .notEmpty().withMessage('La compañía de envío es obligatoria')
        .bail()
        .isInt({ gt: 0 })
        .withMessage('El ID de la compañía de envío debe ser un entero positivo')
        .toInt(),

    body('fechaPedido')
        .optional()
        .isISO8601()
        .withMessage('La fecha del pedido no es válida')
        .toDate(),

    body('fechaEnvio')
        .optional({ nullable: true })
        .isISO8601()
        .withMessage('La fecha de envío no es válida')
        .toDate(),

    body('estado')
        .optional()
        .isIn(estadosPedido)
        .withMessage('El estado debe ser pendiente, enviado, entregado, cancelado o reembolsado'),

    body('costoEnvio')
        .optional()
        .isFloat({
            min: 0,
            max: 99999999.99
        })
        .withMessage('El costo de envío debe ser un número entre 0 y 99999999.99')
        .bail()
        .custom((valor) => {
            if (!/^\d+(\.\d{1,2})?$/.test(String(valor))) {
                throw new Error('El costo de envío admite como máximo dos decimales');
            }

            return true;
        })
        .toFloat(),

    body('fechaEntrega')
        .notEmpty().withMessage('La fecha de entrega es obligatoria')
        .bail()
        .isISO8601()
        .withMessage('La fecha de entrega no es válida')
        .toDate(),

    body('total')
        .notEmpty().withMessage('El total del pedido es obligatorio')
        .bail()
        .isFloat({
            min: 0,
            max: 99999999.99
        })
        .withMessage('El total debe ser un número entre 0 y 99999999.99')
        .bail()
        .custom((valor) => {
            if (!/^\d+(\.\d{1,2})?$/.test(String(valor))) {
                throw new Error('El total admite como máximo dos decimales');
            }

            return true;
        })
        .toFloat(),

    body('direccionEntrega')
        .notEmpty().withMessage('La dirección de entrega es obligatoria')
        .bail()
        .isString()
        .withMessage('La dirección de entrega debe ser un texto')
        .bail()
        .trim()
        .notEmpty()
        .withMessage('La dirección de entrega no puede estar vacía'),

    body('observaciones')
        .optional({ nullable: true })
        .isString()
        .withMessage('Las observaciones deben ser un texto')
        .bail()
        .trim()
        .isLength({ max: 500 })
        .withMessage('Las observaciones no pueden superar los 500 caracteres'),

    validateRequest
];

// Validación para actualizar un pedido.
const updatePedidoValidator = [

    body('clienteId')
        .optional()
        .isInt({ gt: 0 })
        .withMessage('El ID del cliente debe ser un entero positivo')
        .toInt(),

    body('empleadoId')
        .optional()
        .isInt({ gt: 0 })
        .withMessage('El ID del empleado debe ser un entero positivo')
        .toInt(),

    body('companiaEnvioId')
        .optional()
        .isInt({ gt: 0 })
        .withMessage('El ID de la compañía de envío debe ser un entero positivo')
        .toInt(),

    body('fechaPedido')
        .optional()
        .isISO8601()
        .withMessage('La fecha del pedido no es válida')
        .toDate(),

    body('fechaEnvio')
        .optional({ nullable: true })
        .isISO8601()
        .withMessage('La fecha de envío no es válida')
        .toDate(),

    body('estado')
        .optional()
        .isIn(estadosPedido)
        .withMessage('El estado debe ser pendiente, enviado, entregado, cancelado o reembolsado'),

    body('costoEnvio')
        .optional()
        .isFloat({
            min: 0,
            max: 99999999.99
        })
        .withMessage('El costo de envío debe ser un número entre 0 y 99999999.99')
        .bail()
        .custom((valor) => {
            if (!/^\d+(\.\d{1,2})?$/.test(String(valor))) {
                throw new Error('El costo de envío admite como máximo dos decimales');
            }

            return true;
        })
        .toFloat(),

    body('fechaEntrega')
        .optional()
        .isISO8601()
        .withMessage('La fecha de entrega no es válida')
        .toDate(),

    body('total')
        .optional()
        .isFloat({
            min: 0,
            max: 99999999.99
        })
        .withMessage('El total debe ser un número entre 0 y 99999999.99')
        .bail()
        .custom((valor) => {
            if (!/^\d+(\.\d{1,2})?$/.test(String(valor))) {
                throw new Error('El total admite como máximo dos decimales');
            }

            return true;
        })
        .toFloat(),

    body('direccionEntrega')
        .optional()
        .isString()
        .withMessage('La dirección de entrega debe ser un texto')
        .bail()
        .trim()
        .notEmpty()
        .withMessage('La dirección de entrega no puede estar vacía'),

    body('observaciones')
        .optional({ nullable: true })
        .isString()
        .withMessage('Las observaciones deben ser un texto')
        .bail()
        .trim()
        .isLength({ max: 500 })
        .withMessage('Las observaciones no pueden superar los 500 caracteres'),

    // Evitar actualizaciones vacías.
    body().custom((_, { req }) => {
        if (Object.keys(req.body).length === 0) {
            throw new Error(
                'Debe enviar al menos un campo para actualizar'
            );
        }

        return true;
    }),

    validateRequest
];

// Validación para actualizar únicamente el estado de un pedido.
const updateEstadoPedidoValidator = [

    body('estado')
        .notEmpty().withMessage('El estado del pedido es obligatorio')
        .bail()
        .isIn(estadosPedido)
        .withMessage('El estado debe ser pendiente, enviado, entregado, cancelado o reembolsado'),

    validateRequest
];

// Validación del ID de pedido.
const obtenerIDPedidoValidator = [

    param('id')
        .isInt({ gt: 0 })
        .withMessage('El ID del pedido debe ser un entero positivo')
        .toInt(),

    validateRequest
];

// Validación para buscar pedidos por cliente.
const obtenerPorClienteValidator = [

    param('clienteId')
        .isInt({ gt: 0 })
        .withMessage('El ID del cliente debe ser un entero positivo')
        .toInt(),

    validateRequest
];

// Validación para buscar pedidos por empleado.
const obtenerPorEmpleadoValidator = [

    param('empleadoId')
        .isInt({ gt: 0 })
        .withMessage('El ID del empleado debe ser un entero positivo')
        .toInt(),

    validateRequest
];

// Validación para buscar pedidos por compañía de envío.
const obtenerPorCompaniaEnvioValidator = [

    param('companiaEnvioId')
        .isInt({ gt: 0 })
        .withMessage('El ID de la compañía de envío debe ser un entero positivo')
        .toInt(),

    validateRequest
];

// Validación para buscar pedidos por estado.
const obtenerPorEstadoValidator = [

    param('estado')
        .isIn(estadosPedido)
        .withMessage('El estado debe ser pendiente, enviado, entregado, cancelado o reembolsado'),

    validateRequest
];

// Validación para buscar pedidos por rango de fechas.
const obtenerPorFechaValidator = [

    query('fechaInicio')
        .notEmpty().withMessage('La fecha de inicio es obligatoria')
        .bail()
        .isISO8601()
        .withMessage('La fecha de inicio no es válida'),

    query('fechaFin')
        .notEmpty().withMessage('La fecha de fin es obligatoria')
        .bail()
        .isISO8601()
        .withMessage('La fecha de fin no es válida'),

    query().custom((_, { req }) => {
        const fechaInicio = req.query?.fechaInicio as string | undefined;
        const fechaFin = req.query?.fechaFin as string | undefined;

        if (
            fechaInicio &&
            fechaFin &&
            new Date(fechaInicio) > fechaFinParaComparar(fechaFin)
        ) {
            throw new Error(
                'La fecha de inicio no puede ser posterior a la fecha de fin'
            );
        }

        return true;
    }),

    validateRequest
];

// Validación para buscar pedidos por fecha de entrega.
const obtenerPorFechaEntregaValidator = [

    query('fechaInicio')
        .notEmpty().withMessage('La fecha de inicio es obligatoria')
        .bail()
        .isISO8601()
        .withMessage('La fecha de inicio no es válida'),

    query('fechaFin')
        .notEmpty().withMessage('La fecha de fin es obligatoria')
        .bail()
        .isISO8601()
        .withMessage('La fecha de fin no es válida'),

    query().custom((_, { req }) => {
        const fechaInicio = req.query?.fechaInicio as string | undefined;
        const fechaFin = req.query?.fechaFin as string | undefined;

        if (
            fechaInicio &&
            fechaFin &&
            new Date(fechaInicio) > fechaFinParaComparar(fechaFin)
        ) {
            throw new Error(
                'La fecha de inicio no puede ser posterior a la fecha de fin'
            );
        }

        return true;
    }),

    validateRequest
];

// Validación para buscar pedidos por dirección.
const obtenerPorDireccionValidator = [

    param('direccion')
        .isString()
        .withMessage('La dirección debe ser un texto')
        .bail()
        .trim()
        .notEmpty()
        .withMessage('La dirección de entrega es obligatoria'),

    validateRequest
];

export {
    createPedidoValidator,
    updatePedidoValidator,
    updateEstadoPedidoValidator,
    obtenerIDPedidoValidator,
    obtenerPorClienteValidator,
    obtenerPorEmpleadoValidator,
    obtenerPorCompaniaEnvioValidator,
    obtenerPorEstadoValidator,
    obtenerPorFechaValidator,
    obtenerPorFechaEntregaValidator,
    obtenerPorDireccionValidator
};
