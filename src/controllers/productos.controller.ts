
import { param } from 'express-validator';
import * as Producto from '../models/productos.model.js';
import { HttpError, asyncHandler, parseId, requerir } from '../utils/http.js';


// Listado de productos
const listar = asyncHandler(async (req, res) => {
    const productos = await Producto.listar();

    res.status(200).json(productos);
});


// Obtener producto por ID
const obtener = asyncHandler(async (req, res) => {
    const id = parseId(req.params.id);

    const producto = await Producto.obtener(id);

    res.status(200).json(producto);
});


// Obtener producto por código
const obtenerPorCodigo = asyncHandler(async (req, res) => {
    const codigo = req.params.codigo;
    if (typeof codigo !== 'string' || !codigo.trim()) throw new HttpError(400, "El código del producto es obligatorio");
    const producto = await Producto.obtenerPorCodigo(codigo);
    res.status(200).json(producto);
});


// Obtener productos por categoría
const obtenerPorCategoria = asyncHandler(async (req, res) => {
    const categoriaId = parseId(req.params.categoriaId);
    const productos = await Producto.obtenerPorCategoria(categoriaId);
    res.status(200).json(productos);
});


// Obtener productos por proveedor
const obtenerPorProveedor = asyncHandler(async (req, res) => {
    const proveedorId = parseId(req.params.proveedorId);
    const productos = await Producto.obtenerPorProveedor(proveedorId);
    res.status(200).json(productos);
});


// Obtener productos por marca
const obtenerPorMarca = asyncHandler(async (req, res) => {
    const marcaId = parseId(req.params.marcaId);
    const productos = await Producto.obtenerPorMarca(marcaId);
    res.status(200).json(productos);
});


// Obtener productos por estado
const obtenerPorEstado = asyncHandler(async (req, res) => {
    const activo = req.params.activo;
    if (activo !== 'true' && activo !== 'false') throw new HttpError(400, "El estado debe ser true o false");
    const productos = await Producto.obtenerPorEstado(activo === 'true');
    res.status(200).json(productos);
});


// Crear producto
const crear = asyncHandler(async (req, res) => {
    const {
        codigo,
        nombre,
        descripcion,
        precio,
        peso,
        stockMinimo,
        stock,
        categoriaId,
        proveedorId,
        marcaId,
        imagen,
        activo,
        unidadmedidaId,
        impuestoId
    } = req.body;

    requerir(req.body, [
        'codigo',
        'nombre',
        'precio',
        'categoriaId',
        'proveedorId',
        'marcaId',
        'unidadmedidaId',
        'impuestoId'
    ]);

    const productoId = await Producto.crear({
        codigo,
        nombre,
        descripcion,
        precio,
        peso,
        stockMinimo,
        stock,
        categoriaId,
        proveedorId,
        marcaId,
        imagen,
        activo,
        unidadmedidaId,
        impuestoId
    });

    res.status(201).json({
        mensaje: "Producto registrado correctamente",
        id: productoId
    });
});


// Actualizar producto
const actualizar = asyncHandler(async (req, res) => {
    const id = parseId(req.params.id);
    requerir(req.body, [
        'codigo',
        'nombre',
        'precio',
        'descripcion',
        'peso',
        'stockMinimo',
        'stock',
        'categoriaId',
        'proveedorId',
        'marcaId',
        'imagen',
        'activo',
        'unidadmedidaId',
        'impuestoId'
    ]);

    const datos = {
        codigo: req.body.codigo,
        nombre: req.body.nombre,
        descripcion: req.body.descripcion,
        precio: req.body.precio,
        peso: req.body.peso,
        stockMinimo: req.body.stockMinimo,
        stock: req.body.stock,
        categoriaId: req.body.categoriaId,
        proveedorId: req.body.proveedorId,
        marcaId: req.body.marcaId,
        imagen: req.body.imagen,
        activo: req.body.activo,
        unidadmedidaId: req.body.unidadmedidaId,
        impuestoId: req.body.impuestoId
    };

    const producto = await Producto.actualizar(id, datos);
    res.status(200).json({
        mensaje: "Producto actualizado correctamente",
        data: producto
    });
});


// Incrementar o descontar stock del producto
const modificarStock = asyncHandler(async (req, res) => {
    const id = parseId(req.params.id);
    const { cantidad, operacion } = req.body;
    if (operacion !== 'incrementar' && operacion !== 'descontar') throw new HttpError(400, "La operación debe ser incrementar o descontar");
    const producto = await Producto.modificarStock(id, cantidad, operacion);
    res.status(200).json({
        mensaje: operacion === 'incrementar'
            ? "Stock incrementado correctamente"
            : "Stock descontado correctamente",
        data: producto
    });
});


// Desactivar producto
const desactivar = asyncHandler(async (req, res) => {
    const id = parseId(req.params.id);
    const resultado = await Producto.desactivar(id);
    res.status(200).json(resultado);
});


// Activar producto
const activar = asyncHandler(async (req, res) => {
    const id = parseId(req.params.id);
    const resultado = await Producto.activar(id);
    res.status(200).json(resultado);
});


// Eliminar producto
const eliminar = asyncHandler(async (req, res) => {
    const id = parseId(req.params.id);
    const resultado = await Producto.eliminar(id);
    res.status(200).json(resultado);
});


export {
    listar,
    obtener,
    obtenerPorCodigo,
    obtenerPorCategoria,
    obtenerPorProveedor,
    obtenerPorMarca,
    obtenerPorEstado,
    crear,
    actualizar,
    modificarStock,
    desactivar,
    activar,
    eliminar
};