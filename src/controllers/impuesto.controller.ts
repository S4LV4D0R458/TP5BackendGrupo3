import * as Impuesto from '../models/impuesto.model.js';
import { HttpError, asyncHandler, parseId, requerir } from '../utils/http.js';

// Busca un impuesto por ID y lanza 404 si no existe
const buscarOFallar = async (id: number) => {
    const impuesto = await Impuesto.obtener(id);
    if (!impuesto) throw new HttpError(404, 'Impuesto no encontrado');
    return impuesto;
}

// GET coleccion: todos los impuestos
const listar = asyncHandler(async (_req, res) => {
    res.json(await Impuesto.listar());
});

// GET activos: solo los impuestos activos
const listarActivos = asyncHandler(async (_req, res) => {
    res.json(await Impuesto.listarActivos());
});

// GET por ID: comprueba existencia
const obtener = asyncHandler(async (req, res) => {
    res.json(await buscarOFallar(parseId(req.params.id)));
});

// GET por código: comprueba existencia por código
const obtenerPorCodigo = asyncHandler(async (req, res) => {
    requerir(req.params, ['codigo']);
    const codigo = req.params.codigo;
    if (typeof codigo !== 'string') {
        throw new HttpError(400, 'El código debe ser un texto');
    }   
    const impuesto = await Impuesto.obtenerPorCodigo(codigo);
    if (!impuesto) throw new HttpError(404, 'Impuesto no encontrado');
    res.json(impuesto);
});

// POST: crea los campos obligatorios
const crear = asyncHandler(async (req, res) => {
    requerir(req.body, ['codigo', 'nombre', 'porcentaje']);
    const {nombre, codigo, porcentaje, descripcion} = req.body;

  if (typeof nombre !== 'string' || typeof codigo !== 'string') {
    throw new HttpError(400, 'El nombre y el código deben ser textos');
  }

  if (typeof porcentaje !== 'number' || !Number.isFinite(porcentaje)) {
    throw new HttpError(400, 'El porcentaje debe ser un número válido');
  }

  if (descripcion !== undefined && typeof descripcion !== 'string') {
    throw new HttpError(400, 'La descripción debe ser un texto');
  }

  await Impuesto.crear({ nombre, codigo, porcentaje, descripcion });
  res.status(201).json({ mensaje: 'Impuesto creado correctamente' });
});

// PUT: comprueba existencia antes de actualizar
const actualizar = asyncHandler(async (req, res) => {
    const id = parseId(req.params.id);
    await buscarOFallar(id);
    const { nombre, codigo, porcentaje, descripcion, activo } = req.body;
    if (nombre !== undefined && typeof nombre !== 'string') {
        throw new HttpError(400, 'El nombre debe ser un texto');
    }

    if (codigo !== undefined && typeof codigo !== 'string') {
        throw new HttpError(400, 'El código debe ser un texto');
    }

    if (porcentaje !== undefined && (typeof porcentaje !== 'number' || !Number.isFinite(porcentaje))) {
        throw new HttpError(400, 'El porcentaje debe ser un número válido');
    }

    if (descripcion !== undefined && typeof descripcion !== 'string') {
        throw new HttpError(400, 'La descripción debe ser un texto');
    }
    
    if (activo !== undefined && typeof activo !== 'boolean') {
        throw new HttpError(400, 'El estado activo debe ser un valor booleano');
    }

    await Impuesto.actualizar(id, { nombre, codigo, porcentaje, descripcion, activo });
    res.json({ mensaje: 'Impuesto actualizado correctamente' });
});

// PATCH: desactiva un impuesto
const desactivar = asyncHandler(async (req, res) => {
    const id = parseId(req.params.id);
    await buscarOFallar(id);
    await Impuesto.desactivar(id);
    res.json({ mensaje: 'Impuesto desactivado correctamente' });
});

// DELETE: verifica existencia antes de eliminar
const eliminar = asyncHandler(async (req, res) => {
    const id = parseId(req.params.id);
    await buscarOFallar(id);
    await Impuesto.eliminar(id);
    res.json({ mensaje: 'Impuesto eliminado correctamente' });
});

export default { listar, listarActivos, obtener, obtenerPorCodigo, crear, actualizar, desactivar, eliminar };