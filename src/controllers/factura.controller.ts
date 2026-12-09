import * as Factura from '../models/factura.model.js';
import { HttpError, asyncHandler, parseId, requerir } from '../utils/http.js';

// ##########################################
// LISTAR TODAS LAS FACTURAS
// ##########################################

const listar = asyncHandler(async (req, res) => {

    const facturas = await Factura.listar();

    if (!facturas) {
        throw new HttpError(400, 'No se pudieron listar las facturas');
    }

    res.status(200).json({
        ok: true,
        total: facturas.length,
        data: facturas
    });
});

// ##########################################
// OBTENER UNA FACTURA POR ID
// ##########################################

const obtener = asyncHandler(async (req, res) => {

    const id = parseId(req.params.id);

    const factura = await Factura.obtener(id);

    if (!factura) {
        throw new HttpError(404, 'No se pudo encontrar la factura solicitada');
    }

    res.status(200).json({
        ok: true,
        data: factura
    });
});

// ##########################################
// OBTENER UNA FACTURA POR NÚMERO DE COMPROBANTE
// ##########################################

const obtenerPorNumero = asyncHandler(async (req, res) => {
    const numeroComprobante = req.params.numeroComprobante;
    if (!numeroComprobante || Array.isArray(numeroComprobante)) throw new HttpError(400, 'El número del comprobante es inválido');
    const factura = await Factura.obtenerPorNumero(numeroComprobante);
    res.status(200).json({ ok: true, data: factura});
});

// ##########################################
// OBTENER FACTURA ASOCIADA A UNA VENTA
// ##########################################

const obtenerPorVenta = asyncHandler(async (req, res) => {

    const ventaId = parseId(req.params.ventaId);

    const factura = await Factura.obtenerPorVenta(ventaId);

    if (!factura) {
        throw new HttpError(404, 'No existe una factura asociada a esta venta');
    }

    res.status(200).json({
        ok: true,
        data: factura
    });
});

// ##########################################
// CREAR UNA NUEVA FACTURA
// ##########################################

const crear = asyncHandler(async (req, res) => {

    const {
        tipoComprobante,
        puntoVenta,
        numeroComprobante,
        fechaEmision,
        CAE,
        vencimientoCAE,
        ventaId
    } = req.body;

    // Validar campos obligatorios
    requerir(req.body, [
        'tipoComprobante',
        'puntoVenta',
        'numeroComprobante',
        'fechaEmision',
        'CAE',
        'vencimientoCAE',
        'ventaId'
    ]);

    // Validar tipos de datos numéricos
    if (
        !Number.isInteger(puntoVenta) ||
        puntoVenta <= 0 ||
        !Number.isInteger(ventaId) ||
        ventaId <= 0
    ) {
        throw new HttpError(400, 'El punto de venta y el ID de venta deben ser números enteros positivos');
    }

    // Convertir fechas
    const datos = {
        tipoComprobante,
        puntoVenta,
        numeroComprobante,
        fechaEmision: new Date(fechaEmision),
        CAE,
        vencimientoCAE: new Date(vencimientoCAE),
        ventaId
    };

    // Validar fechas
    if (
        Number.isNaN(datos.fechaEmision.getTime()) ||
        Number.isNaN(datos.vencimientoCAE.getTime())
    ) {
        throw new HttpError(400, 'Las fechas de emisión y vencimiento del CAE no son válidas');
    }

    // Ejecutar creación en Repository
    const id = await Factura.crear(datos);

    res.status(201).json({
        ok: true,
        mensaje: 'Factura creada correctamente',
        data: { id }
    });
});

// ##########################################
// ACTUALIZAR UNA FACTURA EXISTENTE
// ##########################################

const actualizar = asyncHandler(async (req, res) => {

    const id = parseId(req.params.id);

    const {
        tipoComprobante,
        puntoVenta,
        numeroComprobante,
        fechaEmision,
        CAE,
        vencimientoCAE,
        ventaId
    } = req.body;

    // Validar campos obligatorios
    requerir(req.body, [
       'tipoComprobante',
       'puntoVenta',
       'numeroComprobante',
       'fechaEmision',
       'CAE',
       'vencimientoCAE',
       'ventaId'
    ]);

    // Validar valores numéricos
    if (
        !Number.isInteger(puntoVenta) ||
        puntoVenta <= 0 ||
        !Number.isInteger(ventaId) ||
        ventaId <= 0
    ) {
        throw new HttpError(400, 'El punto de venta y el ID de venta deben ser números enteros positivos');
    }

    // Preparar datos para actualizar
    const datos = {
        tipoComprobante,
        puntoVenta,
        numeroComprobante,
        fechaEmision: new Date(fechaEmision),
        CAE,
        vencimientoCAE: new Date(vencimientoCAE),
        ventaId
    };

    // Validar fechas
    if (Number.isNaN(datos.fechaEmision.getTime()) || Number.isNaN(datos.vencimientoCAE.getTime())) throw new HttpError(400, 'Las fechas de la factura no son válidas');
    // Ejecutar actualización en Repository
    const factura = await Factura.actualizar(id, datos);
    res.status(200).json({ ok: true, mensaje: 'Factura actualizada correctamente', data: factura});
});

// ##########################################
// ELIMINAR UNA FACTURA
// ##########################################

const eliminar = asyncHandler(async (req, res) => {
    const id = parseId(req.params.id);
    await Factura.eliminar(id);
    res.status(200).json({ ok: true, mensaje: 'Factura eliminada correctamente'});
  });

// ##########################################
// EXPORTAR CONTROLADORES
// ##########################################

export {
    listar,
    obtener,
    obtenerPorNumero,
    obtenerPorVenta,
    crear,
    actualizar,
    eliminar
};