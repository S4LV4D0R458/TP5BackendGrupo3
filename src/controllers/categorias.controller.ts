
import * as Categoria from '../repositories/categorias.repository.js';
import { HttpError, asyncHandler, parseId, requerir } from '../utils/http.js';

// Listar todas las categorías.
const listar = asyncHandler(async (req, res) => {
    const categorias = await Categoria.listar();
    res.status(200).json(categorias);
});


// Obtener una categoría por ID.
const obtener = asyncHandler(async (req, res) => {
    const id = parseId(req.params.id);
    const categoria = await Categoria.obtener(id);
    res.status(200).json(categoria);
});


// Obtener una categoría por nombre.
const obtenerPorNombre = asyncHandler(async (req, res) => {
    const nombre = req.params.nombre;
    if (typeof nombre !== 'string' || !nombre.trim()) throw new HttpError(400, "Nombre de categoría inválido");

    const categoria = await Categoria.obtenerPorNombre(nombre);

    res.status(200).json(categoria);
});


// Obtener subcategorías de una categoría.
const obtenerSubcategorias = asyncHandler(async (req, res) => {
    const categoriaPadreId = parseId(req.params.id);

    const subcategorias = await Categoria.obtenerSubcategorias(categoriaPadreId);

    res.status(200).json(subcategorias);
});


// Obtener todas las categorías principales.
const obtenerPrincipales = asyncHandler(async (req, res) => {
    const categorias = await Categoria.obtenerPrincipales();

    res.status(200).json(categorias);
});


// Crear una categoría.
const crear = asyncHandler(async (req, res) => {
    const {
        imagen,
        nombre,
        descripcion,
        categoriaPadreId
    } = req.body;

    requerir(req.body, [
        'imagen',
        'nombre',
        'descripcion'
    ]);

    // Validar tipos de datos.
    if (
        typeof imagen !== 'string' ||
        typeof nombre !== 'string' ||
        typeof descripcion !== 'string'
    ) {
        throw new HttpError(400, "Los datos de la categoría no son válidos");
    }

    if (
        categoriaPadreId !== undefined &&
        categoriaPadreId !== null &&
        (
            typeof categoriaPadreId !== 'number' ||
            !Number.isInteger(categoriaPadreId) ||
            categoriaPadreId <= 0
        )
    ) {
        throw new HttpError(400, "El ID de la categoría padre no es válido");
    }

    const datos = {
        imagen,
        nombre,
        descripcion,
        ...(categoriaPadreId !== undefined && { categoriaPadreId })
    };

    const categoriaId = await Categoria.crear(datos);

    res.status(201).json({
        mensaje: "Categoría registrada correctamente",
        id: categoriaId
    });
});


// Actualizar una categoría.
const actualizar = asyncHandler(async (req, res) => {
    const id = parseId(req.params.id);

    const {
        imagen,
        nombre,
        descripcion,
        categoriaPadreId
    } = req.body;

    // Verificar que se envíe al menos un campo.
    if (Object.keys(req.body).length === 0) {
        throw new HttpError(400, "Debe proporcionar datos para actualizar");
    }

    // Validar tipos de datos.
    if (
        imagen !== undefined &&
        typeof imagen !== 'string'
    ) {
        throw new HttpError(400, "La imagen no es válida");
    }

    if (
        nombre !== undefined &&
        typeof nombre !== 'string'
    ) {
        throw new HttpError(400, "El nombre no es válido");
    }

    if (
        descripcion !== undefined &&
        typeof descripcion !== 'string'
    ) {
        throw new HttpError(400, "La descripción no es válida");
    }

    if (
        categoriaPadreId !== undefined &&
        categoriaPadreId !== null &&
        (
            typeof categoriaPadreId !== 'number' ||
            !Number.isInteger(categoriaPadreId) ||
            categoriaPadreId <= 0
        )
    ) {
        throw new HttpError(400, "El ID de la categoría padre no es válido");
    }

    const datos = {
        ...(imagen !== undefined && { imagen }),
        ...(nombre !== undefined && { nombre }),
        ...(descripcion !== undefined && { descripcion }),
        ...(categoriaPadreId !== undefined && { categoriaPadreId })
    };

    const categoria = await Categoria.actualizar(id, datos);

    res.status(200).json({
        mensaje: "Categoría actualizada correctamente",
        data: categoria
    });
});


// Eliminar una categoría.
const eliminar = asyncHandler(async (req, res) => {
    const id = parseId(req.params.id);

    const resultado = await Categoria.eliminar(id);

    res.status(200).json(resultado);
});


export default {
    listar,
    obtener,
    obtenerPorNombre,
    obtenerSubcategorias,
    obtenerPrincipales,
    crear,
    actualizar,
    eliminar
};
