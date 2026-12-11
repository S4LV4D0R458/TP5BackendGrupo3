
import { param } from 'express-validator';
import * as Sucursales from '../repositories/sucursales.repository.js';
import {
    HttpError,
    asyncHandler,
    parseId,
    requerir
} from '../utils/http.js';

// Listar todas las sucursales
const listar = asyncHandler(async (req, res) => {
    const sucursales = await Sucursales.listar();

    res.status(200).json(sucursales);
});

// Obtener una sucursal por ID
const obtener = asyncHandler(async (req, res) => {
    const id = parseId(req.params.id);

    const sucursal = await Sucursales.obtener(id);

    res.status(200).json(sucursal);
});

// Obtener sucursales por ciudad
// Obtener sucursales por ciudad
const obtenerPorCiudad = asyncHandler(async (req, res) => {
    const ciudad = req.params.ciudad;

    if (typeof ciudad !== 'string' || !ciudad.trim()) {
        throw new HttpError(
            400,
            "Debe proporcionar una ciudad válida"
        );
    }

    const sucursales = await Sucursales.obtenerPorCiudad(ciudad);

    res.status(200).json(sucursales);
});

// Obtener sucursales por provincia
const obtenerPorProvincia = asyncHandler(async (req, res) => {
    const provincia = req.params.provincia;
    if (typeof provincia !== 'string' || !provincia.trim()) { throw new HttpError(400, "Debe proporcionar una provincia válida"); }
    const sucursales = await Sucursales.obtenerPorProvincia(provincia);
    res.status(200).json(sucursales);
});

// Obtener sucursales por país
const obtenerPorPais = asyncHandler(async (req, res) => {
    const pais = req.params.pais;

    if (typeof pais !== 'string' || !pais.trim()) { throw new HttpError(400, "Debe proporcionar un país válido"); }
    const sucursales = await Sucursales.obtenerPorPais(pais);
    res.status(200).json(sucursales);
});

// Obtener una sucursal por email
const obtenerPorEmail = asyncHandler(async (req, res) => {
    const email = req.params.email;
    if (typeof email !== 'string' || !email.trim()) { throw new HttpError(400, "Debe proporcionar un email válido"); }
    const sucursal = await Sucursales.obtenerPorEmail(email);
    res.status(200).json(sucursal);
});

// Obtener sucursales por estado (activo/inactivo)
const obtenerPorEstado = asyncHandler(async (req, res) => {
    const activoParam = req.params.activo;

    if (activoParam !== 'true' && activoParam !== 'false') {
        throw new HttpError(
            400,
            "El estado debe ser true o false"
        );
    }

    const activo = activoParam === 'true';

    const sucursales = await Sucursales.obtenerPorEstado(activo);

    res.status(200).json(sucursales);
});

// Obtener sucursales eliminadas
const obtenerEliminadas = asyncHandler(async (req, res) => {
    const sucursales = await Sucursales.obtenerEliminadas();

    res.status(200).json(sucursales);
});

// Crear una sucursal
const crear = asyncHandler(async (req, res) => {
    const {
        nombre,
        direccion,
        ciudad,
        telefono,
        provincia,
        pais,
        email,
        codigoPostal,
        responsable,
        activo
    } = req.body;

    requerir(req.body, [
        'nombre',
        'direccion',
        'ciudad',
        'telefono',
        'provincia',
        'pais',
        'email',
        'codigoPostal',
        'responsable'
    ]);

    const sucursalId = await Sucursales.crear({
        nombre,
        direccion,
        ciudad,
        telefono,
        provincia,
        pais,
        email,
        codigoPostal,
        responsable,
        activo
    });

    res.status(201).json({
        mensaje: "Sucursal registrada correctamente",
        id: sucursalId
    });
});

// Actualizar una sucursal
const actualizar = asyncHandler(async (req, res) => {
    const id = parseId(req.params.id);

    requerir(req.body, [
        'nombre',
        'direccion',
        'ciudad',
        'telefono',
        'provincia',
        'pais',
        'email',
        'codigoPostal',
        'responsable',
        'activo'
    ].filter(campo => req.body[campo] !== undefined));

    const datos = {
        nombre: req.body.nombre,
        direccion: req.body.direccion,
        ciudad: req.body.ciudad,
        telefono: req.body.telefono,
        provincia: req.body.provincia,
        pais: req.body.pais,
        email: req.body.email,
        codigoPostal: req.body.codigoPostal,
        responsable: req.body.responsable,
        activo: req.body.activo
    };

    const sucursal = await Sucursales.actualizar(id, datos);

    res.status(200).json({
        mensaje: "Sucursal actualizada correctamente",
        data: sucursal
    });
});

// Eliminar una sucursal (Soft Delete)
const eliminar = asyncHandler(async (req, res) => {
    const id = parseId(req.params.id);

    await Sucursales.eliminar(id);

    res.status(200).json({
        mensaje: "Sucursal eliminada correctamente"
    });
});

// Restaurar una sucursal eliminada
const restaurar = asyncHandler(async (req, res) => {
    const id = parseId(req.params.id);

    const sucursal = await Sucursales.restaurar(id);

    res.status(200).json({
        mensaje: "Sucursal restaurada correctamente",
        data: sucursal
    });
});

export {
    listar,
    obtener,
    obtenerPorCiudad,
    obtenerPorProvincia,
    obtenerPorPais,
    obtenerPorEmail,
    obtenerPorEstado,
    obtenerEliminadas,
    crear,
    actualizar,
    eliminar,
    restaurar
};
