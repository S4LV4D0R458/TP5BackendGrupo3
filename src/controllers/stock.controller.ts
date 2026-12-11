import { param } from 'express-validator';
import * as Stock from '../models/stock.model.js';
import { HttpError, asyncHandler, parseId, requerir } from '../utils/http.js';

// Listado de registros de stock
const listar = asyncHandler(async (req, res) => {
    const stocks = await Stock.listar();
    res.status(200).json(stocks);
});

// Obtener stock por ID
const obtener = asyncHandler(async (req, res) => {
    const id = parseId(req.params.id);
    const stock = await Stock.obtener(id);
    res.status(200).json(stock);
});

// Obtener Stock por Producto
const obtenerPorProducto = asyncHandler(async (req, res) => {
    const productoId = parseId(req.params.productoId);
    const stocks = await Stock.obtenerPorProducto(productoId);
    res.status(200).json(stocks);
});


// Obtener Stock por Sucursal
const obtenerPorSucursal = asyncHandler(async (req, res) => {
    const sucursalId = parseId(req.params.sucursalId);
    const stocks = await Stock.obtenerPorSucursal(sucursalId);
    res.status(200).json(stocks);
});


// Obtener Stock por Producto y Sucursal
const obtenerPorProductoSucursal = asyncHandler(async (req, res) => {
    const productoId = parseId(req.params.productoId);
    const sucursalId = parseId(req.params.sucursalId);
    const stock = await Stock.obtenerPorProductoSucursal( productoId, sucursalId);
    res.status(200).json(stock);
});

// Crear un registro de Stock
const crear = asyncHandler(async (req, res) => {
    const {
        productoId,
        sucursalId,
        cantidad,
        stockReservado
    } = req.body;

    const stockId = await Stock.crear({
        productoId,
        sucursalId,
        cantidad,
        stockReservado
    });

    res.status(201).json({
        mensaje: "Stock registrado correctamente",
        id: stockId
    });
});


// Actualizar Stock
const actualizar = asyncHandler(async (req, res) => {
    const id = parseId(req.params.id);

    requerir(req.body, ['cantidad', 'stockReservado']);
    const datos = {
        cantidad: req.body.cantidad,
        stockReservado: req.body.sotckReservado
    }
    
    const stock = await Stock.actualizar(id, datos);

    res.status(200).json({
        mensaje: "Stock actualizado correctamente",
        data: stock
    });
});


// Incrementar o descontar existencias
const modificarCantidad = asyncHandler(async (req, res) => {
    const id = parseId(req.params.id);

    const { cantidad, operacion } = req.body;

    if (operacion !== 'incrementar' && operacion !== 'descontar') {
        throw new HttpError(
            400,
            "La operación debe ser incrementar o descontar"
        );
    }

    const stock = await Stock.modificarCantidad(
        id,
        cantidad,
        operacion
    );

    res.status(200).json({
        mensaje: operacion === 'incrementar'
            ? "Existencias incrementadas correctamente"
            : "Existencias descontadas correctamente",
        data: stock
    });
});


// Eliminar Stock
const eliminar = asyncHandler(async (req, res) => {
    const id = parseId(req.params.id);

    const resultado = await Stock.eliminar(id);

    res.status(200).json(resultado);
});


export {
    listar,
    obtener,
    obtenerPorProducto,
    obtenerPorSucursal,
    obtenerPorProductoSucursal,
    crear,
    actualizar,
    modificarCantidad,
    eliminar
};