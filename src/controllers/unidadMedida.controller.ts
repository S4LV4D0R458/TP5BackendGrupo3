import * as UnidadMedida from '../models/unidadMedida.model.js';
import { HttpError, asyncHandler, parseId, requerir } from '../utils/http.js';

const listar = asyncHandler(async (req, res) => {
    const unidades = await UnidadMedida.listar();
    res.status(200).json(unidades);
});

const obtener = asyncHandler(async (req, res) => {
    const id = parseId(req.params.id);
    const unidad = await UnidadMedida.obtener(id);
    res.status(200).json(unidad);
});

// Obtener unidad de medida por nombre
const obtenerPorNombre = asyncHandler(async (req, res) => {
    const nombre = req.params.nombre;

    if (typeof nombre !== 'string') { throw new HttpError(400, "Nombre de unidad medida inválida");}
    const unidad = await UnidadMedida.obtenerPorNombre(nombre);

    res.status(200).json(unidad);
});


// Obtener unidad de medida por abreviatura
const obtenerPorAbreviatura = asyncHandler(async (req, res) => {
    const abreviatura = req.params.abreviatura;

    if (typeof abreviatura !== 'string') { throw new HttpError(400, "Abreviatura inválida");}
    const unidad = await UnidadMedida.obtenerPorAbreviatura(abreviatura);

    res.status(200).json(unidad);
});


// Crear unidad de medida
const crear = asyncHandler(async (req, res) => {
    const {
        nombre,
        abreviatura,
        descripcion,
        activo
    } = req.body;

    requerir(req.body, [
        'nombre',
        'abreviatura'
    ]);

    const datos = {
        nombre,
        abreviatura,
        ...(descripcion !== undefined && { descripcion }),
        ...(activo !== undefined && { activo })
    };

    const unidadId = await UnidadMedida.crear(datos);

    res.status(201).json({
        mensaje: "Unidad de medida registrada correctamente",
        id: unidadId
    });
});


// Actualizar unidad de medida
const actualizar = asyncHandler(async (req, res) => {
    const id = parseId(req.params.id);

    const datos = {
        ...(req.body.nombre !== undefined && { nombre: req.body.nombre }),
        ...(req.body.abreviatura !== undefined && { abreviatura: req.body.abreviatura }),
        ...(req.body.descripcion !== undefined && { descripcion: req.body.descripcion }),
        ...(req.body.activo !== undefined && { activo: req.body.activo })
    };

    const unidad = await UnidadMedida.actualizar(id, datos);

    res.status(200).json({
        mensaje: "Unidad de medida actualizada correctamente",
        data: unidad
    });
});


// Cambiar estado de unidad de medida
const cambiarEstado = asyncHandler(async (req, res) => {
    const id = parseId(req.params.id);

    requerir(req.body, ['activo']);

    const { activo } = req.body;

    if (typeof activo !== 'boolean') {
        throw new HttpError(
            400,
            "El estado debe ser un valor booleano"
        );
    }

    const unidad = await UnidadMedida.cambiarEstado(id, activo);

    res.status(200).json({
        mensaje: "Estado de la unidad de medida actualizado correctamente",
        data: unidad
    });
});


// Eliminar unidad de medida
const eliminar = asyncHandler(async (req, res) => {
    const id = parseId(req.params.id);

    const resultado = await UnidadMedida.eliminar(id);

    res.status(200).json(resultado);
});


export {
    listar,
    obtener,
    obtenerPorNombre,
    obtenerPorAbreviatura,
    crear,
    actualizar,
    cambiarEstado,
    eliminar
};