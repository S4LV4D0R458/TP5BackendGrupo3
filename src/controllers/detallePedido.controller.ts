
import * as DetallePedido from '../repositories/detallePedido.repository.js';
import {
    asyncHandler,
    parseId
} from '../utils/http.js';

// Listar todos los detalles de pedido.
const listar = asyncHandler(async (req, res) => {
    const detalles = await DetallePedido.listar();

    res.status(200).json(detalles);
});

// Obtener un detalle de pedido por su clave primaria compuesta.
const obtener = asyncHandler(async (req, res) => {
    const pedidoId = parseId(req.params.pedidoId);
    const productoId = parseId(req.params.productoId);

    const detalle = await DetallePedido.obtener(
        pedidoId,
        productoId
    );

    res.status(200).json(detalle);
});

// Obtener un detalle de pedido con todas sus relaciones.
const obtenerRelaciones = asyncHandler(async (req, res) => {
    const pedidoId = parseId(req.params.pedidoId);
    const productoId = parseId(req.params.productoId);

    const detalle = await DetallePedido.obtenerRelaciones(
        pedidoId,
        productoId
    );

    res.status(200).json(detalle);
});

// Obtener todos los detalles pertenecientes a un pedido.
const obtenerPorPedido = asyncHandler(async (req, res) => {
    const pedidoId = parseId(req.params.pedidoId);

    const detalles = await DetallePedido.obtenerPorPedido(
        pedidoId
    );

    res.status(200).json(detalles);
});

// Obtener todos los pedidos en los que participa un producto.
const obtenerPorProducto = asyncHandler(async (req, res) => {
    const productoId = parseId(req.params.productoId);

    const detalles = await DetallePedido.obtenerPorProducto(
        productoId
    );

    res.status(200).json(detalles);
});

// Obtener detalles de un pedido con todas sus relaciones.
const obtenerPorPedidoRelaciones = asyncHandler(async (req, res) => {
    const pedidoId = parseId(req.params.pedidoId);

    const detalles = await DetallePedido.obtenerPorPedidoRelaciones(
        pedidoId
    );

    res.status(200).json(detalles);
});

// Crear un detalle de pedido.
const crear = asyncHandler(async (req, res) => {
    const {
        pedidoId,
        productoId,
        cantidad,
        precioCU,
        descuento,
        porcentajeIVA
    } = req.body;

    const datos = {
        pedidoId,
        productoId,
        cantidad,
        precioCU,
        ...(descuento !== undefined && { descuento }),
        ...(porcentajeIVA !== undefined && { porcentajeIVA })
    };

    const detalle = await DetallePedido.crear(datos);

    res.status(201).json({
        mensaje: "Detalle de pedido registrado correctamente",
        data: detalle
    });
});

// Actualizar un detalle de pedido.
const actualizar = asyncHandler(async (req, res) => {
    const pedidoId = parseId(req.params.pedidoId);
    const productoId = parseId(req.params.productoId);

    const {
        cantidad,
        precioCU,
        descuento,
        porcentajeIVA
    } = req.body;

    const datos = {
        ...(cantidad !== undefined && { cantidad }),
        ...(precioCU !== undefined && { precioCU }),
        ...(descuento !== undefined && { descuento }),
        ...(porcentajeIVA !== undefined && { porcentajeIVA })
    };

    const detalle = await DetallePedido.actualizar(
        pedidoId,
        productoId,
        datos
    );

    res.status(200).json({
        mensaje: "Detalle de pedido actualizado correctamente",
        data: detalle
    });
});

// Eliminar un detalle de pedido.
const eliminar = asyncHandler(async (req, res) => {
    const pedidoId = parseId(req.params.pedidoId);
    const productoId = parseId(req.params.productoId);
    await DetallePedido.eliminar(pedidoId, productoId);
    res.status(200).json({ mensaje: "Detalle de pedido eliminado correctamente" });
});

// Eliminar todos los detalles pertenecientes a un pedido.
const eliminarPorPedido = asyncHandler(async (req, res) => {
    const pedidoId = parseId(req.params.pedidoId);

    const cantidadEliminados = await DetallePedido.eliminarPorPedido(
        pedidoId
    );

    res.status(200).json({
        mensaje: "Detalles del pedido eliminados correctamente",
        cantidad: cantidadEliminados
    });
});

export {
    listar,
    obtener,
    obtenerRelaciones,
    obtenerPorPedido,
    obtenerPorProducto,
    obtenerPorPedidoRelaciones,
    crear,
    actualizar,
    eliminar,
    eliminarPorPedido
};
