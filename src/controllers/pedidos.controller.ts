import * as Pedido from '../models/pedidos.model.js';
import { asyncHandler, parseId } from '../utils/http.js';

import { EstadoPedido } from '../generated/prisma/client.js';

const parsearFechaFinRango = (fecha: string): Date => {
    const limite = new Date(fecha);

    if (/^\d{4}-\d{2}-\d{2}$/.test(fecha)) {
        limite.setUTCHours(23, 59, 59, 999);
    }

    return limite;
};

// Listar todos los pedidos.
const listar = asyncHandler(async (req, res) => {
    const pedidos = await Pedido.listar();

    res.status(200).json(pedidos);
});

// Obtener un pedido por ID.
const obtener = asyncHandler(async (req, res) => {
    const id = parseId(req.params.id);

    const pedido = await Pedido.obtener(id);

    res.status(200).json(pedido);
});

// Obtener un pedido con todas sus relaciones.
const obtenerRelaciones = asyncHandler(async (req, res) => {
    const id = parseId(req.params.id);

    const pedido = await Pedido.obtenerRelaciones(id);

    res.status(200).json(pedido);
});

// Listar pedidos con sus relaciones.
const listarConRelaciones = asyncHandler(async (req, res) => {
    const pedidos = await Pedido.listarConRelaciones();

    res.status(200).json(pedidos);
});

// Obtener pedidos por cliente.
const obtenerPorCliente = asyncHandler(async (req, res) => {
    const clienteId = parseId(req.params.clienteId);

    const pedidos = await Pedido.obtenerPorCliente(clienteId);

    res.status(200).json(pedidos);
});

// Obtener pedidos por empleado.
const obtenerPorEmpleado = asyncHandler(async (req, res) => {
    const empleadoId = parseId(req.params.empleadoId);

    const pedidos = await Pedido.obtenerPorEmpleado(empleadoId);

    res.status(200).json(pedidos);
});

// Obtener pedidos por compañía de envío.
const obtenerPorCompaniaEnvio = asyncHandler(async (req, res) => {
    const companiaEnvioId = parseId(req.params.companiaEnvioId);

    const pedidos = await Pedido.obtenerPorCompaniaEnvio(
        companiaEnvioId
    );

    res.status(200).json(pedidos);
});

// Obtener pedidos por estado.
const obtenerPorEstado = asyncHandler(async (req, res) => {
    const estado = req.params.estado as EstadoPedido;

    const pedidos = await Pedido.obtenerPorEstado(estado);

    res.status(200).json(pedidos);
});

// Obtener pedidos pendientes.
const obtenerPendientes = asyncHandler(async (req, res) => {
    const pedidos = await Pedido.obtenerPendientes();

    res.status(200).json(pedidos);
});

// Obtener pedidos enviados.
const obtenerEnviados = asyncHandler(async (req, res) => {
    const pedidos = await Pedido.obtenerEnviados();

    res.status(200).json(pedidos);
});

// Obtener pedidos entregados.
const obtenerEntregados = asyncHandler(async (req, res) => {
    const pedidos = await Pedido.obtenerEntregados();

    res.status(200).json(pedidos);
});

// Obtener pedidos cancelados.
const obtenerCancelados = asyncHandler(async (req, res) => {
    const pedidos = await Pedido.obtenerCancelados();

    res.status(200).json(pedidos);
});

// Obtener pedidos reembolsados.
const obtenerReembolsados = asyncHandler(async (req, res) => {
    const pedidos = await Pedido.obtenerReembolsados();

    res.status(200).json(pedidos);
});

// Obtener pedidos por rango de fechas.
const obtenerPorFecha = asyncHandler(async (req, res) => {
    const { fechaInicio, fechaFin } = req.query;

    const pedidos = await Pedido.obtenerPorFecha(
        new Date(fechaInicio as string),
        parsearFechaFinRango(fechaFin as string)
    );

    res.status(200).json(pedidos);
});

// Obtener pedidos por fecha de entrega.
const obtenerPorFechaEntrega = asyncHandler(async (req, res) => {
    const { fechaInicio, fechaFin } = req.query;

    const pedidos = await Pedido.obtenerPorFechaEntrega(
        new Date(fechaInicio as string),
        parsearFechaFinRango(fechaFin as string)
    );

    res.status(200).json(pedidos);
});

// Obtener pedidos por dirección de entrega.
const obtenerPorDireccion = asyncHandler(async (req, res) => {
    const direccion = req.params.direccion;

    const pedidos = await Pedido.obtenerPorDireccion(direccion as string);

    res.status(200).json(pedidos);
});

// Crear un pedido.
const crear = asyncHandler(async (req, res) => {
    const {
        clienteId,
        empleadoId,
        companiaEnvioId,
        fechaPedido,
        fechaEnvio,
        estado,
        costoEnvio,
        fechaEntrega,
        total,
        direccionEntrega,
        observaciones
    } = req.body;

    const datos = {
        clienteId,
        empleadoId,
        companiaEnvioId,
        fechaEntrega: new Date(fechaEntrega),
        total,
        direccionEntrega,
        ...(fechaPedido !== undefined && {
            fechaPedido: new Date(fechaPedido)
        }),
        ...(fechaEnvio !== undefined && {
            fechaEnvio: fechaEnvio === null
                ? null
                : new Date(fechaEnvio)
        }),
        ...(estado !== undefined && { estado }),
        ...(costoEnvio !== undefined && { costoEnvio }),
        ...(observaciones !== undefined && { observaciones })
    };

    const pedidoId = await Pedido.crear(datos);

    res.status(201).json({
        mensaje: "Pedido registrado correctamente",
        id: pedidoId
    });
});

// Actualizar un pedido.
const actualizar = asyncHandler(async (req, res) => {
    const id = parseId(req.params.id);

    const {
        clienteId,
        empleadoId,
        companiaEnvioId,
        fechaPedido,
        fechaEnvio,
        estado,
        costoEnvio,
        fechaEntrega,
        total,
        direccionEntrega,
        observaciones
    } = req.body;

    const datos = {
        ...(clienteId !== undefined && { clienteId }),
        ...(empleadoId !== undefined && { empleadoId }),
        ...(companiaEnvioId !== undefined && { companiaEnvioId }),
        ...(fechaPedido !== undefined && {
            fechaPedido: new Date(fechaPedido)
        }),
        ...(fechaEnvio !== undefined && {
            fechaEnvio: fechaEnvio === null
                ? null
                : new Date(fechaEnvio)
        }),
        ...(estado !== undefined && { estado }),
        ...(costoEnvio !== undefined && { costoEnvio }),
        ...(fechaEntrega !== undefined && {
            fechaEntrega: new Date(fechaEntrega)
        }),
        ...(total !== undefined && { total }),
        ...(direccionEntrega !== undefined && { direccionEntrega }),
        ...(observaciones !== undefined && { observaciones })
    };

    const pedido = await Pedido.actualizar(id, datos);

    res.status(200).json({
        mensaje: "Pedido actualizado correctamente",
        data: pedido
    });
});

// Actualizar el estado de un pedido.
const actualizarEstado = asyncHandler(async (req, res) => {
    const id = parseId(req.params.id);

    const { estado } = req.body;

    const pedido = await Pedido.actualizarEstado(
        id,
        estado as EstadoPedido
    );

    res.status(200).json({
        mensaje: "Estado del pedido actualizado correctamente",
        data: pedido
    });
});

// Eliminar un pedido.
const eliminar = asyncHandler(async (req, res) => {
    const id = parseId(req.params.id);

    await Pedido.eliminar(id);

    res.status(200).json({
        mensaje: "Pedido eliminado correctamente"
    });
});

export {
    listar,
    obtener,
    obtenerRelaciones,
    listarConRelaciones,
    obtenerPorCliente,
    obtenerPorEmpleado,
    obtenerPorCompaniaEnvio,
    obtenerPorEstado,
    obtenerPendientes,
    obtenerEnviados,
    obtenerEntregados,
    obtenerCancelados,
    obtenerReembolsados,
    obtenerPorFecha,
    obtenerPorFechaEntrega,
    obtenerPorDireccion,
    crear,
    actualizar,
    actualizarEstado,
    eliminar
};