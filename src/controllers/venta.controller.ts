import * as Venta from '../models/venta.model.js';
import { HttpError, asyncHandler, parseId, requerir } from '../utils/http.js';
import { EstadoVenta } from '../generated/prisma/client.js';

// Listar todas las ventas
const listar = asyncHandler(async (req, res) => {
    const ventas = await Venta.listar();

    res.status(200).json({
        mensaje: 'Ventas obtenidas correctamente',
        data: ventas
    });
});

// Obtener una venta por ID
const obtener = asyncHandler(async (req, res) => {
    const id = parseId(req.params.id, 'id');

    const venta = await Venta.obtener(id);

    res.status(200).json({
        mensaje: 'Venta obtenida correctamente',
        data: venta
    });
});

// Obtener una venta por número
const obtenerPorNumero = asyncHandler(async (req, res) => {
    const numVenta = req.params.numVenta;

    if (typeof numVenta !== 'string' || !numVenta.trim()) {
        throw new HttpError(400, 'El número de venta es obligatorio');
    }

    const venta = await Venta.obtenerPorNumero(numVenta);

    res.status(200).json({
        mensaje: 'Venta obtenida correctamente',
        data: venta
    });
});

// Obtener ventas de un cliente
const obtenerPorCliente = asyncHandler(async (req, res) => {
    const clienteId = parseId(req.params.clienteId, 'clienteId');

    const ventas = await Venta.obtenerPorCliente(clienteId);

    res.status(200).json({
        mensaje: 'Ventas del cliente obtenidas correctamente',
        data: ventas
    });
});

// Obtener ventas realizadas por un empleado
const obtenerPorEmpleado = asyncHandler(async (req, res) => {
    const empleadoId = parseId(req.params.empleadoId, 'empleadoId');

    const ventas = await Venta.obtenerPorEmpleado(empleadoId);

    res.status(200).json({
        mensaje: 'Ventas del empleado obtenidas correctamente',
        data: ventas
    });
});

// Obtener ventas por estado
const obtenerPorEstado = asyncHandler(async (req, res) => {
    const estado = req.params.estado;

    if (!Object.values(EstadoVenta).includes(estado as EstadoVenta)) {
        throw new HttpError(400, 'El estado de venta no es válido');
    }

    const ventas = await Venta.obtenerPorEstado(estado as EstadoVenta);

    res.status(200).json({
        mensaje: 'Ventas filtradas correctamente',
        data: ventas
    });
});

// Crear una venta
const crear = asyncHandler(async (req, res) => {
    requerir(req.body, [
        'numVenta',
        'clienteId',
        'empleadoId',
        'subtotal',
        'total'
    ]);

    const {
        numVenta,
        clienteId,
        empleadoId,
        fecha,
        subtotal,
        descuento,
        impuestos,
        total,
        estado,
        tipoComprobante
    } = req.body;

    // Validar relaciones
    const cliente = parseId(clienteId, 'clienteId');
    const empleado = parseId(empleadoId, 'empleadoId');

    // Validar fecha
    let fechaVenta: Date | undefined;

    if (fecha !== undefined) {
        fechaVenta = new Date(fecha);

        if (Number.isNaN(fechaVenta.getTime())) {
            throw new HttpError(400, 'La fecha de venta no es válida');
        }
    }

    // Validar estado
    if (
        estado !== undefined &&
        !Object.values(EstadoVenta).includes(estado as EstadoVenta)
    ) {
        throw new HttpError(400, 'El estado de venta no es válido');
    }

    // Preparar datos
    const datos = {
        numVenta,
        clienteId: cliente,
        empleadoId: empleado,
        subtotal,
        total,
        ...(fechaVenta !== undefined && { fecha: fechaVenta }),
        ...(descuento !== undefined && { descuento }),
        ...(impuestos !== undefined && { impuestos }),
        ...(estado !== undefined && { estado: estado as EstadoVenta }),
        ...(tipoComprobante !== undefined && { tipoComprobante })
    };

    const id = await Venta.crear(datos);

    res.status(201).json({
        mensaje: 'Venta registrada correctamente',
        data: { id }
    });
});

// Actualizar una venta
const actualizar = asyncHandler(async (req, res) => {
    const id = parseId(req.params.id, 'id');

    const datos = req.body;

    requerir(datos, []);

    // Validar IDs de relaciones si fueron enviados
    if (datos.clienteId !== undefined) {
        datos.clienteId = parseId(datos.clienteId, 'clienteId');
    }

    if (datos.empleadoId !== undefined) {
        datos.empleadoId = parseId(datos.empleadoId, 'empleadoId');
    }

    // Validar estado si fue enviado
    if (
        datos.estado !== undefined &&
        !Object.values(EstadoVenta).includes(datos.estado as EstadoVenta)
    ) {
        throw new HttpError(400, 'El estado de venta no es válido');
    }

    // Validar fecha si fue enviada
    if (datos.fecha !== undefined) {
        const fecha = new Date(datos.fecha);

        if (Number.isNaN(fecha.getTime())) {
            throw new HttpError(400, 'La fecha de venta no es válida');
        }

        datos.fecha = fecha;
    }

    const ventaActualizada = await Venta.actualizar(id, datos);

    res.status(200).json({
        mensaje: 'Venta actualizada correctamente',
        data: ventaActualizada
    });
});

// Anular una venta (Soft Delete)
const eliminar = asyncHandler(async (req, res) => {
    const id = parseId(req.params.id, 'id');

    await Venta.eliminar(id);

    res.status(200).json({
        mensaje: 'Venta anulada correctamente'
    });
});

// Listar ventas eliminadas
const listarEliminadas = asyncHandler(async (req, res) => {
    const ventas = await Venta.listarEliminadas();

    res.status(200).json({
        mensaje: 'Ventas eliminadas obtenidas correctamente',
        data: ventas
    });
});

export {
    listar,
    listarEliminadas,
    obtener,
    obtenerPorCliente,
    obtenerPorEmpleado,
    obtenerPorEstado,
    obtenerPorNumero,
    actualizar,
    eliminar,
    crear
}