import * as Proveedor from '../models/proveedores.model.js';
import { HttpError, asyncHandler, parseId, requerir } from '../utils/http.js';

// Listar todos los proveedores no eliminados.
const listar = asyncHandler(async (req, res) => {
    const proveedores = await Proveedor.listar();
    res.status(200).json(proveedores);
});

// Obtener un proveedor por ID.
const obtener = asyncHandler(async (req, res) => {
    const id = parseId(req.params.id);
    const proveedor = await Proveedor.obtener(id);
    res.status(200).json(proveedor);
});

// Obtener proveedores por nombre.
const obtenerPorNombre = asyncHandler(async (req, res) => {
    const nombre = req.params.nombre;
    if (typeof nombre !== 'string' || !nombre.trim()) throw new HttpError(400, "Nombre de proveedor inválido");
    const proveedores = await Proveedor.obtenerPorNombre(nombre);
    res.status(200).json(proveedores);
});

// Obtener un proveedor por CUIT.
const obtenerPorCuit = asyncHandler(async (req, res) => {
    const cuit = req.params.cuit;
    if (typeof cuit !== 'string' || !cuit.trim()) throw new HttpError(400, "CUIT de proveedor inválido");
    const proveedor = await Proveedor.obtenerPorCuit(cuit);
    res.status(200).json(proveedor);
});

// Obtener proveedores por ciudad.
const obtenerPorCiudad = asyncHandler(async (req, res) => {
    const ciudad = req.params.ciudad;
    if (typeof ciudad !== 'string' || !ciudad.trim()) throw new HttpError(400, "Ciudad inválida");
    const proveedores = await Proveedor.obtenerPorCiudad(ciudad);
    res.status(200).json(proveedores);
});

// Obtener proveedores por provincia.
const obtenerPorProvincia = asyncHandler(async (req, res) => {
    const provincia = req.params.provincia;
    if (typeof provincia !== 'string' || !provincia.trim()) throw new HttpError(400, "Provincia inválida");
    const proveedores = await Proveedor.obtenerPorProvincia(provincia);
    res.status(200).json(proveedores);
});

// Obtener proveedores activos.
const obtenerActivos = asyncHandler(async (req, res) => {
    const proveedores = await Proveedor.obtenerActivos();
    res.status(200).json(proveedores);
});

// Obtener proveedores inactivos.
const obtenerInactivos = asyncHandler(async (req, res) => {
    const proveedores = await Proveedor.obtenerInactivos();
    res.status(200).json(proveedores);
});

// Obtener proveedores eliminados lógicamente.
const obtenerEliminados = asyncHandler(async (req, res) => {
    const proveedores = await Proveedor.obtenerEliminados();
    res.status(200).json(proveedores);
});

// Obtener productos asociados a un proveedor.
const obtenerProductos = asyncHandler(async (req, res) => {
    const id = parseId(req.params.id);
    const productos = await Proveedor.obtenerProductos(id);
    res.status(200).json(productos);
});

// Crear un proveedor.
const crear = asyncHandler(async (req, res) => {
    const {
        nombre,
        contacto,
        telefono,
        email,
        direccion,
        ciudad,
        activo,
        cuit,
        provincia,
        pais,
        codigoPostal,
        notas,
        plazoEntrega,
        diasEntrega,
        condicionFiscal
    } = req.body;

    requerir(req.body, [
        'nombre',
        'contacto',
        'telefono',
        'email',
        'direccion',
        'ciudad',
        'cuit',
        'provincia',
        'pais',
        'codigoPostal',
        'plazoEntrega',
        'diasEntrega'
    ]);

    const datos = {
        nombre,
        contacto,
        telefono,
        email,
        direccion,
        ciudad,
        cuit,
        provincia,
        pais,
        codigoPostal,
        plazoEntrega,
        diasEntrega,
        ...(activo !== undefined && { activo }),
        ...(notas !== undefined && { notas }),
        ...(condicionFiscal !== undefined && { condicionFiscal })
    };

    const proveedorId = await Proveedor.crear(datos);

    res.status(201).json({
        mensaje: "Proveedor registrado correctamente",
        id: proveedorId
    });
});

// Actualizar un proveedor.
const actualizar = asyncHandler(async (req, res) => {
    const id = parseId(req.params.id);

    const {
        nombre,
        contacto,
        telefono,
        email,
        direccion,
        ciudad,
        activo,
        cuit,
        provincia,
        pais,
        codigoPostal,
        notas,
        plazoEntrega,
        diasEntrega,
        condicionFiscal
    } = req.body;

    requerir(req.body, [
        'nombre',
        'contacto',
        'telefono',
        'email',
        'direccion',
        'ciudad',
        'cuit',
        'provincia',
        'pais',
        'codigoPostal',
        'plazoEntrega',
        'diasEntrega'
    ]);

    const datos = {
        nombre,
        contacto,
        telefono,
        email,
        direccion,
        ciudad,
        cuit,
        provincia,
        pais,
        codigoPostal,
        plazoEntrega,
        diasEntrega,
        ...(activo !== undefined && { activo }),
        ...(notas !== undefined && { notas }),
        ...(condicionFiscal !== undefined && { condicionFiscal })
    };

    const proveedor = await Proveedor.actualizar(id, datos);

    res.status(200).json({
        mensaje: "Proveedor actualizado correctamente",
        data: proveedor
    });
});

// Eliminar un proveedor (Soft Delete).
const eliminar = asyncHandler(async (req, res) => {
    const id = parseId(req.params.id);

    await Proveedor.eliminar(id);

    res.status(200).json({
        mensaje: "Proveedor eliminado correctamente"
    });
});

// Restaurar un proveedor eliminado.
const restaurar = asyncHandler(async (req, res) => {
    const id = parseId(req.params.id);

    const proveedor = await Proveedor.restaurar(id);

    res.status(200).json({
        mensaje: "Proveedor restaurado correctamente",
        data: proveedor
    });
});

export {
    listar,
    obtener,
    obtenerPorNombre,
    obtenerPorCuit,
    obtenerPorCiudad,
    obtenerPorProvincia,
    obtenerActivos,
    obtenerInactivos,
    obtenerEliminados,
    obtenerProductos,
    crear,
    actualizar,
    eliminar,
    restaurar
};
