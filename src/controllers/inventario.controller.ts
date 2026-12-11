
import * as Inventario from '../models/inventario.model.js';
import { EstadoPedido } from '../generated/prisma/client.js';
import { HttpError, asyncHandler, parseId, requerir } from '../utils/http.js';


// Listar inventarios
const listar = asyncHandler(async (req, res) => {
    const inventarios = await Inventario.listar();
    res.status(200).json(inventarios);
});


// Obtener inventario por ID
const obtener = asyncHandler(async (req, res) => {
    const id = parseId(req.params.id);
    const inventario = await Inventario.obtener(id);
    res.status(200).json(inventario);
});


// Obtener inventarios por sucursal
const obtenerPorSucursal = asyncHandler(async (req, res) => {
    const sucursalId = parseId(req.params.sucursalId);
    const inventarios = await Inventario.obtenerPorSucursal(sucursalId);

    res.status(200).json(inventarios);
});


// Obtener inventarios por estado
const obtenerPorEstado = asyncHandler(async (req, res) => {
    const estado = req.params.estado;

    if (
        typeof estado !== 'string' ||
        !Object.values(EstadoPedido).includes(estado as EstadoPedido)
    ) {
        throw new HttpError(400, "Estado de inventario inválido");
    }

    const inventarios = await Inventario.obtenerPorEstado(
        estado as EstadoPedido
    );

    res.status(200).json(inventarios);
});


// Obtener inventarios por sucursal y estado
const obtenerPorSucursalEstado = asyncHandler(async (req, res) => {
    const sucursalId = parseId(req.params.sucursalId);
    const estado = req.params.estado;

    if (
        typeof estado !== 'string' ||
        !Object.values(EstadoPedido).includes(estado as EstadoPedido)
    ) {
        throw new HttpError(400, "Estado de inventario inválido");
    }

    const inventarios = await Inventario.obtenerPorSucursalEstado(
        sucursalId,
        estado as EstadoPedido
    );

    res.status(200).json(inventarios);
});


// Crear inventario
const crear = asyncHandler(async (req, res) => {
    const {
        sucursalId,
        fecha,
        estado,
        observacion
    } = req.body;

    requerir(req.body, [
        'sucursalId',
        'estado'
    ]);

    if (!Number.isInteger(sucursalId) || sucursalId <= 0) {
        throw new HttpError(400, "El ID de sucursal debe ser un entero positivo");
    }

    if (
        typeof estado !== 'string' ||
        !Object.values(EstadoPedido).includes(estado as EstadoPedido)
    ) {
        throw new HttpError(400, "Estado de inventario inválido");
    }

    if (
        fecha !== undefined &&
        (typeof fecha !== 'string' || isNaN(Date.parse(fecha)))
    ) {
        throw new HttpError(400, "La fecha del inventario es inválida");
    }

    if (
        observacion !== undefined &&
        observacion !== null &&
        typeof observacion !== 'string'
    ) {
        throw new HttpError(400, "La observación debe ser un texto");
    }

    if (
        typeof observacion === 'string' &&
        observacion.length > 200
    ) {
        throw new HttpError(400, "La observación no puede superar los 200 caracteres");
    }

    const datos = {
        sucursalId,
        estado: estado as EstadoPedido,
        ...(fecha !== undefined && { fecha: new Date(fecha) }),
        ...(observacion !== undefined && { observacion })
    };

    const inventarioId = await Inventario.crear(datos);

    res.status(201).json({
        mensaje: "Inventario registrado correctamente",
        id: inventarioId
    });
});


// Actualizar inventario
const actualizar = asyncHandler(async (req, res) => {
    const id = parseId(req.params.id);

    requerir(req.body, [
        'fecha',
        'estado',
        'observacion'
    ]);

    const { fecha, estado, observacion } = req.body;

    if (
        fecha !== undefined &&
        (typeof fecha !== 'string' || isNaN(Date.parse(fecha)))
    ) {
        throw new HttpError(400, "La fecha del inventario es inválida");
    }

    if (
        estado !== undefined &&
        (
            typeof estado !== 'string' ||
            !Object.values(EstadoPedido).includes(estado as EstadoPedido)
        )
    ) {
        throw new HttpError(400, "Estado de inventario inválido");
    }

    if (
        observacion !== undefined &&
        observacion !== null &&
        typeof observacion !== 'string'
    ) {
        throw new HttpError(400, "La observación debe ser un texto");
    }

    if (
        typeof observacion === 'string' &&
        observacion.length > 200
    ) {
        throw new HttpError(400, "La observación no puede superar los 200 caracteres");
    }

    const datos = {
        ...(fecha !== undefined && { fecha: new Date(fecha) }),
        ...(estado !== undefined && { estado: estado as EstadoPedido }),
        ...(observacion !== undefined && { observacion })
    };

    const inventario = await Inventario.actualizar(id, datos);

    res.status(200).json({
        mensaje: "Inventario actualizado correctamente",
        data: inventario
    });
});


// Actualizar estado del inventario
const actualizarEstado = asyncHandler(async (req, res) => {
    const id = parseId(req.params.id);

    requerir(req.body, ['estado']);

    const { estado } = req.body;

    if (
        typeof estado !== 'string' ||
        !Object.values(EstadoPedido).includes(estado as EstadoPedido)
    ) {
        throw new HttpError(400, "Estado de inventario inválido");
    }

    const inventario = await Inventario.actualizarEstado(
        id,
        estado as EstadoPedido
    );

    res.status(200).json({
        mensaje: "Estado del inventario actualizado correctamente",
        data: inventario
    });
});


// Eliminar inventario
const eliminar = asyncHandler(async (req, res) => {
    const id = parseId(req.params.id);

    const resultado = await Inventario.eliminar(id);

    res.status(200).json(resultado);
});


export {
    listar,
    obtener,
    obtenerPorSucursal,
    obtenerPorEstado,
    obtenerPorSucursalEstado,
    crear,
    actualizar,
    actualizarEstado,
    eliminar
};
