
import * as Marca from '../models/marca.model.js';
import { HttpError, asyncHandler, parseId, requerir } from '../utils/http.js';

// Listar todas las marcas
const listar = asyncHandler(async (req, res) => {
    const marcas = await Marca.listar();

    res.status(200).json({
        mensaje: 'Marcas obtenidas correctamente',
        data: marcas
    });
});

// Obtener una marca por ID
const obtener = asyncHandler(async (req, res) => {
    const id = parseId(req.params.id, 'id');

    const marca = await Marca.obtener(id);

    res.status(200).json({
        mensaje: 'Marca obtenida correctamente',
        data: marca
    });
});

// Obtener una marca por nombre
const obtenerPorNombre = asyncHandler(async (req, res) => {
    const nombre = req.params.nombre;

    if (typeof nombre !== 'string' || !nombre.trim()) {
        throw new HttpError(400, 'El nombre de la marca es obligatorio');
    }

    const marca = await Marca.obtenerPorNombre(nombre.trim());

    res.status(200).json({
        mensaje: 'Marca obtenida correctamente',
        data: marca
    });
});

// Obtener marcas que tengan productos asociados
const obtenerConProductos = asyncHandler(async (req, res) => {
    const marcas = await Marca.obtenerConProductos();

    res.status(200).json({
        mensaje: 'Marcas con productos obtenidas correctamente',
        data: marcas
    });
});

// Crear una marca
const crear = asyncHandler(async (req, res) => {
    requerir(req.body, [
        'nombre',
        'imagen',
        'descripcion'
    ]);

    const { nombre, imagen, descripcion } = req.body;

    // Validar nombre
    if (typeof nombre !== 'string' || !nombre.trim()) {
        throw new HttpError(400, 'El nombre de la marca es obligatorio');
    }

    if (nombre.trim().length > 100) {
        throw new HttpError(400, 'El nombre de la marca no puede superar los 100 caracteres');
    }

    // Validar imagen
    if (typeof imagen !== 'string' || !imagen.trim()) {
        throw new HttpError(400, 'La imagen de la marca es obligatoria');
    }

    if (imagen.trim().length > 200) {
        throw new HttpError(400, 'La imagen no puede superar los 200 caracteres');
    }

    // Validar descripción
    if (typeof descripcion !== 'string' || !descripcion.trim()) {
        throw new HttpError(400, 'La descripción de la marca es obligatoria');
    }

    if (descripcion.trim().length > 200) {
        throw new HttpError(400, 'La descripción no puede superar los 200 caracteres');
    }

    const datos = {
        nombre: nombre.trim(),
        imagen: imagen.trim(),
        descripcion: descripcion.trim()
    };

    const id = await Marca.crear(datos);

    res.status(201).json({
        mensaje: 'Marca registrada correctamente',
        data: { id }
    });
});

// Actualizar una marca
const actualizar = asyncHandler(async (req, res) => {
    const id = parseId(req.params.id, 'id');

    const datos = req.body;

    requerir(datos, []);

    // Validar nombre si fue enviado
    if (datos.nombre !== undefined) {
        if (
            typeof datos.nombre !== 'string' ||
            !datos.nombre.trim() ||
            datos.nombre.trim().length > 100
        ) {
            throw new HttpError(400, 'El nombre de la marca no es válido');
        }

        datos.nombre = datos.nombre.trim();
    }

    // Validar imagen si fue enviada
    if (datos.imagen !== undefined) {
        if (
            typeof datos.imagen !== 'string' ||
            !datos.imagen.trim() ||
            datos.imagen.trim().length > 200
        ) {
            throw new HttpError(400, 'La imagen de la marca no es válida');
        }

        datos.imagen = datos.imagen.trim();
    }

    // Validar descripción si fue enviada
    if (datos.descripcion !== undefined) {
        if (
            typeof datos.descripcion !== 'string' ||
            !datos.descripcion.trim() ||
            datos.descripcion.trim().length > 200
        ) {
            throw new HttpError(400, 'La descripción de la marca no es válida');
        }

        datos.descripcion = datos.descripcion.trim();
    }

    const marcaActualizada = await Marca.actualizar(id, datos);

    res.status(200).json({
        mensaje: 'Marca actualizada correctamente',
        data: marcaActualizada
    });
});

// Eliminar una marca
const eliminar = asyncHandler(async (req, res) => {
    const id = parseId(req.params.id, 'id');

    await Marca.eliminar(id);

    res.status(200).json({
        mensaje: 'Marca eliminada correctamente'
    });
});

export {
    listar,
    obtener,
    obtenerPorNombre,
    obtenerConProductos,
    crear,
    actualizar,
    eliminar
};
