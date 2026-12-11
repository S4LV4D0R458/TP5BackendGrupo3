
import * as Lote from '../models/lote.model.js';
import { HttpError, asyncHandler, parseId, requerir } from '../utils/http.js';

// Listar todos los lotes
const listar = asyncHandler(async (req, res) => {
    const lotes = await Lote.listar();

    res.status(200).json({
        mensaje: 'Lotes obtenidos correctamente',
        data: lotes
    });
});

// Obtener un lote por ID
const obtener = asyncHandler(async (req, res) => {
    const id = parseId(req.params.id, 'id');

    const lote = await Lote.obtener(id);

    res.status(200).json({
        mensaje: 'Lote obtenido correctamente',
        data: lote
    });
});

// Obtener lotes de un producto
const obtenerPorProducto = asyncHandler(async (req, res) => {
    const productoId = parseId(req.params.productoId, 'productoId');
    
    const lotes = await Lote.obtenerPorProducto(productoId);

    res.status(200).json({
        mensaje: 'Lotes del producto obtenidos correctamente',
        data: lotes
    });
});

// Obtener un lote por número y producto
const obtenerPorNumero = asyncHandler(async (req, res) => {
    const productoId = parseId(req.params.productoId, 'productoId');
    const numeroLote = req.params.numeroLote;

    if (typeof numeroLote !== 'string' || !numeroLote.trim()) {
        throw new HttpError(400, 'El número de lote es obligatorio');
    }

    const lote = await Lote.obtenerPorNumero(productoId, numeroLote.trim());

    res.status(200).json({
        mensaje: 'Lote obtenido correctamente',
        data: lote
    });
});

// Obtener lotes próximos a vencer
const obtenerProximosAVencer = asyncHandler(async (req, res) => {
    const dias = Number(req.query.dias ?? 30);

    if (!Number.isInteger(dias) || dias < 0) {
        throw new HttpError(400, 'La cantidad de días debe ser un entero mayor o igual a cero');
    }

    const lotes = await Lote.obtenerProximosAVencer(dias);

    res.status(200).json({
        mensaje: 'Lotes próximos a vencer obtenidos correctamente',
        data: lotes
    });
});

// Crear un lote
const crear = asyncHandler(async (req, res) => {
    requerir(req.body, [
        'productoId',
        'numeroLote',
        'fechaFabricado',
        'fechaVencimiento',
        'cantidad'
    ]);

    const {
        productoId,
        numeroLote,
        fechaFabricado,
        fechaVencimiento,
        cantidad
    } = req.body;

    // Validar ID del producto
    const producto = parseId(productoId, 'productoId');

    // Validar número de lote
    if (typeof numeroLote !== 'string' || !numeroLote.trim()) {
        throw new HttpError(400, 'El número de lote es obligatorio');
    }

    if (numeroLote.trim().length > 50) {
        throw new HttpError(400, 'El número de lote no puede superar los 50 caracteres');
    }

    // Validar fechas
    const fechaFabricacion = new Date(fechaFabricado);
    const fechaVencimientoLote = new Date(fechaVencimiento);

    if (
        Number.isNaN(fechaFabricacion.getTime()) ||
        Number.isNaN(fechaVencimientoLote.getTime())
    ) {
        throw new HttpError(400, 'Las fechas del lote no son válidas');
    }

    if (fechaVencimientoLote < fechaFabricacion) {
        throw new HttpError(400, 'La fecha de vencimiento no puede ser anterior a la fecha de fabricación');
    }

    // Validar cantidad
    if (!Number.isInteger(cantidad) || cantidad <= 0) {
        throw new HttpError(400, 'La cantidad debe ser un entero mayor a cero');
    }

    const datos = {
        productoId: producto,
        numeroLote: numeroLote.trim(),
        fechaFabricado: fechaFabricacion,
        fechaVencimiento: fechaVencimientoLote,
        cantidad
    };

    const id = await Lote.crear(datos);

    res.status(201).json({
        mensaje: 'Lote registrado correctamente',
        data: { id }
    });
});

// Actualizar un lote
const actualizar = asyncHandler(async (req, res) => {
    const id = parseId(req.params.id, 'id');

    const datos = req.body;

    requerir(datos, []);

    // Validar producto si fue enviado
    if (datos.productoId !== undefined) {
        datos.productoId = parseId(datos.productoId, 'productoId');
    }

    // Validar número de lote
    if (datos.numeroLote !== undefined) {
        if (
            typeof datos.numeroLote !== 'string' ||
            !datos.numeroLote.trim() ||
            datos.numeroLote.trim().length > 50
        ) {
            throw new HttpError(400, 'El número de lote no es válido');
        }

        datos.numeroLote = datos.numeroLote.trim();
    }

    // Validar fecha de fabricación
    if (datos.fechaFabricado !== undefined) {
        const fecha = new Date(datos.fechaFabricado);

        if (Number.isNaN(fecha.getTime())) {
            throw new HttpError(400, 'La fecha de fabricación no es válida');
        }

        datos.fechaFabricado = fecha;
    }

    // Validar fecha de vencimiento
    if (datos.fechaVencimiento !== undefined) {
        const fecha = new Date(datos.fechaVencimiento);

        if (Number.isNaN(fecha.getTime())) {
            throw new HttpError(400, 'La fecha de vencimiento no es válida');
        }

        datos.fechaVencimiento = fecha;
    }

    // Validar cantidad
    if (datos.cantidad !== undefined) {
        if (!Number.isInteger(datos.cantidad) || datos.cantidad <= 0) {
            throw new HttpError(400, 'La cantidad debe ser un entero mayor a cero');
        }
    }

    // Validar consistencia de fechas
    if (
        datos.fechaFabricado !== undefined ||
        datos.fechaVencimiento !== undefined
    ) {
        const loteActual = await Lote.obtener(id);

        const fechaFabricado = datos.fechaFabricado ?? loteActual.fechaFabricado;
        const fechaVencimiento = datos.fechaVencimiento ?? loteActual.fechaVencimiento;

        if (fechaVencimiento < fechaFabricado) {
            throw new HttpError(400, 'La fecha de vencimiento no puede ser anterior a la fecha de fabricación');
        }
    }

    const loteActualizado = await Lote.actualizar(id, datos);

    res.status(200).json({
        mensaje: 'Lote actualizado correctamente',
        data: loteActualizado
    });
});

// Eliminar un lote cuando el producto se vence
const eliminar = asyncHandler(async (req, res) => {
    const id = parseId(req.params.id, 'id');

    await Lote.eliminar(id);

    res.status(200).json({ mensaje: 'Lote eliminado correctamente y vencido'});
});

const listarVencidos = asyncHandler(async (req, res) => {
    const lotes = await Lote.listarVencidos();

    res.status(200).json({
        mensaje: 'Productos vencidos obtenidos correctamente',
        total: lotes.length,
        datos: lotes
    });
});

export {
    listar,
    listarVencidos,
    obtener,
    obtenerPorProducto,
    obtenerPorNumero,
    obtenerProximosAVencer,
    crear,
    actualizar,
    eliminar
};
