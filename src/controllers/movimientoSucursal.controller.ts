
import * as MovimientoSucursal from '../models/movimientoSucursal.model.js';
import { tipoMovimiento, EstadoSucursal } from '../generated/prisma/client.js';
import { HttpError, asyncHandler, parseId, requerir } from '../utils/http.js';


// Listar todos los movimientos
const listar = asyncHandler(async (req, res) => {
    const movimientos = await MovimientoSucursal.listar();

    res.status(200).json(movimientos);
});


// Obtener movimiento por ID
const obtener = asyncHandler(async (req, res) => {
    const id = parseId(req.params.id);

    const movimiento = await MovimientoSucursal.obtener(id);

    res.status(200).json(movimiento);
});


// Obtener movimientos por producto
const obtenerPorProducto = asyncHandler(async (req, res) => {
    const productoId = parseId(req.params.productoId);

    const movimientos = await MovimientoSucursal.obtenerPorProducto(
        productoId
    );

    res.status(200).json(movimientos);
});


// Obtener movimientos por sucursal
const obtenerPorSucursal = asyncHandler(async (req, res) => {
    const sucursalId = parseId(req.params.sucursalId);

    const movimientos = await MovimientoSucursal.obtenerPorSucursal(
        sucursalId
    );

    res.status(200).json(movimientos);
});


// Obtener movimientos asociados a un pedido
const obtenerPorPedido = asyncHandler(async (req, res) => {
    const pedidoId = parseId(req.params.pedidoId);

    const movimientos = await MovimientoSucursal.obtenerPorPedido(
        pedidoId
    );

    res.status(200).json(movimientos);
});


// Obtener movimientos por tipo
const obtenerPorTipo = asyncHandler(async (req, res) => {
    const tipo = req.params.tipo;

    if (
        typeof tipo !== 'string' ||
        !Object.values(tipoMovimiento).includes(tipo as tipoMovimiento)
    ) {
        throw new HttpError(400, "Tipo de movimiento inválido");
    }

    const movimientos = await MovimientoSucursal.obtenerPorTipo(
        tipo as tipoMovimiento
    );

    res.status(200).json(movimientos);
});


// Obtener movimientos por estado
const obtenerPorEstado = asyncHandler(async (req, res) => {
    const estado = req.params.estado;

    if (
        typeof estado !== 'string' ||
        !Object.values(EstadoSucursal).includes(estado as EstadoSucursal)
    ) {
        throw new HttpError(400, "Estado de sucursal inválido");
    }

    const movimientos = await MovimientoSucursal.obtenerPorEstado(
        estado as EstadoSucursal
    );

    res.status(200).json(movimientos);
});



// Crear movimiento de sucursal
const crear = asyncHandler(async (req, res) => {
    const {
        productoId,
        sucursalId,
        pedidoId,
        tipo,
        cantidad,
        motivo,
        total,
        estado
    } = req.body;

    // Verificar campos obligatorios
    requerir(req.body, [
        'productoId',
        'sucursalId',
        'total'
    ]);

    // Construir datos
    const datos = {
        productoId,
        sucursalId,
        total,

        ...(pedidoId !== undefined && { pedidoId }),
        ...(tipo !== undefined && {
            tipo: tipo as tipoMovimiento
        }),
        ...(cantidad !== undefined && { cantidad }),
        ...(motivo !== undefined && { motivo }),
        ...(estado !== undefined && {
            estado: estado as EstadoSucursal
        })
    };

    const movimientoId = await MovimientoSucursal.crear(datos);

    res.status(201).json({
        mensaje: "Movimiento de sucursal registrado correctamente",
        id: movimientoId
    });
});




// Actualizar movimiento de sucursal
const actualizar = asyncHandler(async (req, res) => {
    const id = parseId(req.params.id);

    // Verificar que se envíe al menos un campo
    requerir(req.body, [
        'productoId',
        'sucursalId',
        'pedidoId',
        'tipo',
        'cantidad',
        'motivo',
        'total',
        'estado'
    ]);

    const {
        productoId,
        sucursalId,
        pedidoId,
        tipo,
        cantidad,
        motivo,
        total,
        estado
    } = req.body;

    // Construir datos
    const datos = {
        ...(productoId !== undefined && { productoId }),
        ...(sucursalId !== undefined && { sucursalId }),
        ...(pedidoId !== undefined && { pedidoId }),
        ...(tipo !== undefined && {
            tipo: tipo as tipoMovimiento
        }),
        ...(cantidad !== undefined && { cantidad }),
        ...(motivo !== undefined && { motivo }),
        ...(total !== undefined && { total }),
        ...(estado !== undefined && {
            estado: estado as EstadoSucursal
        })
    };

    const movimiento = await MovimientoSucursal.actualizar(
        id,
        datos
    );

    res.status(200).json({
        mensaje: "Movimiento de sucursal actualizado correctamente",
        data: movimiento
    });
});



// Actualizar estado del movimiento
const actualizarEstado = asyncHandler(async (req, res) => {
    const id = parseId(req.params.id);

    requerir(req.body, ['estado']);

    const { estado } = req.body;

    if (
        typeof estado !== 'string' ||
        !Object.values(EstadoSucursal).includes(estado as EstadoSucursal)
    ) {
        throw new HttpError(
            400,
            "Estado de sucursal inválido"
        );
    }

    const movimiento = await MovimientoSucursal.actualizar(
        id,
        {
            estado: estado as EstadoSucursal
        }
    );

    res.status(200).json({
        mensaje: "Estado del movimiento actualizado correctamente",
        data: movimiento
    });
});


// Eliminar movimiento
const eliminar = asyncHandler(async (req, res) => {
    const id = parseId(req.params.id);

    await MovimientoSucursal.eliminar(id);

    res.status(200).json({
        mensaje: "Movimiento de sucursal eliminado correctamente"
    });
});


export {
    listar,
    obtener,
    obtenerPorProducto,
    obtenerPorSucursal,
    obtenerPorPedido,
    obtenerPorTipo,
    obtenerPorEstado,
    crear,
    actualizar,
    actualizarEstado,
    eliminar
};
