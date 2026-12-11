import { param } from 'express-validator';
import * as Reembolso from '../models/reembolso.model.js';
import { EstadoPedido } from '../generated/prisma/client.js';
import { HttpError, asyncHandler, parseId, requerir } from '../utils/http.js';
import { parse } from 'dotenv';

// Listar todos los reembolsos
const listar = asyncHandler(async (req, res) => {
    const reembolsos = await Reembolso.listar();
    res.status(200).json(reembolsos);
});

// Obtener un reembolso por ID
const obtener = asyncHandler(async (req, res) => {
    const id = parseId(req.params.id);
    const reembolso = await Reembolso.obtener(id);
    res.status(200).json(reembolso);
});

// Obtener reembolsos por venta
const obtenerPorVenta = asyncHandler(async (req, res) => {
    const ventaId = parseId(req.params.ventaId);
    const reembolsos = await Reembolso.obtenerPorVenta(ventaId);
    res.status(200).json(reembolsos);
});

// Obtener Reembolsos por Cliente
const obtenerPorCliente = asyncHandler(async (req, res) => {
    const clienteId = parseId(req.params.clienteId);
    const reembolsos = await Reembolso.obtenerPorCliente(clienteId);
    res.status(200).json(reembolsos);
});


// Obtener Reembolso por Venta y Cliente
const obtenerPorVentaCliente = asyncHandler(async (req, res) => {
    const ventaId = parseId(req.params.ventaId);
    const clienteId = parseId(req.params.clienteId);
    const reembolso = await Reembolso.obtenerPorVentaCliente(ventaId, clienteId);
    res.status(200).json(reembolso);
});


// Crear un Reembolso
const crear = asyncHandler(async (req, res) => {
    const {
        ventaId,
        clienteId,
        motivo,
        estado
    } = req.body;

    requerir(req.body, [
        'ventaId',
        'clienteId',
        'motivo'
    ]);

    const datos = {
        ventaId: parseId(ventaId),
        clienteId: parseId(clienteId),
        motivo,
        ...(estado !== undefined && { estado })
    };

    const reembolsoId = await Reembolso.crear(datos);
    res.status(201).json({
        mensaje: "Reembolso registrado correctamente",
        id: reembolsoId
    });
});


// Actualizar Reembolso
const actualizar = asyncHandler(async (req, res) => {
    const id = parseId(req.params.id);
    requerir(req.body, ['motivo', 'estado']);
    const datos = { motivo: req.body.motivo, estado: req.body.estado };

    const reembolso = await Reembolso.actualizar(id, datos);
    res.status(200).json({
        mensaje: "Reembolso actualizado correctamente",
        data: reembolso
    });
});


// Cambiar Estado del Reembolso
const cambiarEstado = asyncHandler(async (req, res) => {
    const id = parseId(req.params.id);
    requerir(req.body, ['estado']);
    const { estado } = req.body;
    const estadosValidos = Object.values(EstadoPedido);

    if (!estadosValidos.includes(estado)) throw new HttpError(400, "El estado del reembolso no es válido");
    const reembolso = await Reembolso.cambiarEstado(id,estado);
    res.status(200).json({
        mensaje: "Estado del reembolso actualizado correctamente",
        data: reembolso
    });
});


// Eliminar Reembolso
const eliminar = asyncHandler(async (req, res) => {
    const id = parseId(req.params.id);
    const resultado = await Reembolso.eliminar(id);
    res.status(200).json(resultado);
});


export {
    listar,
    obtener,
    obtenerPorVenta,
    obtenerPorCliente,
    obtenerPorVentaCliente,
    crear,
    actualizar,
    cambiarEstado,
    eliminar
};