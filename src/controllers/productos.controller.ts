
import * as Producto from '../models/productos.model.js';
import {
  HttpError,
  asyncHandler,
  parseId,
  numOpcional,
  requerir,
} from '../utils/http.js';

import type { DatosProducto } from '../models/productos.model.js';


// Valida que el body sea un objeto JSON.
function obtenerBody(body: unknown): Record<string, unknown> {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    throw new HttpError(
      400,
      'El cuerpo de la solicitud debe ser un objeto JSON',
    );
  }

  return body as Record<string, unknown>;
}


// Valida los campos y tipos de datos del producto.
const validarBody: (
  body: unknown,
  parcial?: boolean,
) => asserts body is DatosProducto = (body, parcial = false) => {
  const datos = obtenerBody(body);

  // Campos obligatorios para POST y PUT.
  if (!parcial) {
    requerir(datos, [
      'codigo',
      'nombre',
      'precio',
      'proveedor_id',
      'categoria_id',
      'marca_id',
      'unidad_medida_id',
      'impuesto_id',
    ]);
  }

  // Código.
  if (datos.codigo !== undefined) {
    if (
      typeof datos.codigo !== 'string' ||
      datos.codigo.trim() === ''
    ) {
      throw new HttpError(400, 'El código debe ser un texto no vacío');
    }

    if (datos.codigo.length > 50) {
      throw new HttpError(400, 'El código no puede superar los 50 caracteres');
    }
  }

  // Nombre.
  if (datos.nombre !== undefined) {
    if (
      typeof datos.nombre !== 'string' ||
      datos.nombre.trim() === ''
    ) {
      throw new HttpError(400, 'El nombre debe ser un texto no vacío');
    }

    if (datos.nombre.length > 100) {
      throw new HttpError(400, 'El nombre no puede superar los 100 caracteres');
    }
  }

  // Descripción.
  if (datos.descripcion !== undefined) {
    if (
      datos.descripcion !== null &&
      typeof datos.descripcion !== 'string'
    ) {
      throw new HttpError(400, 'La descripción debe ser un texto o null');
    }

    if (
      typeof datos.descripcion === 'string' &&
      datos.descripcion.length > 200
    ) {
      throw new HttpError(400, 'La descripción no puede superar los 200 caracteres');
    }
  }

  // Precio.
  if (datos.precio !== undefined) {
    if (
      typeof datos.precio !== 'number' ||
      !Number.isFinite(datos.precio) ||
      datos.precio < 0
    ) {
      throw new HttpError(
        400,
        'El precio debe ser un número mayor o igual a 0',
      );
    }
  }

  // Peso.
  if (datos.peso !== undefined && datos.peso !== null) {
    if (
      typeof datos.peso !== 'number' ||
      !Number.isFinite(datos.peso) ||
      datos.peso < 0
    ) {
      throw new HttpError(
        400,
        'El peso debe ser un número mayor o igual a 0 o null',
      );
    }
  }

  // Stock mínimo.
  if (datos.stockMinimo !== undefined) {
    if (
      typeof datos.stockMinimo !== 'number' ||
      !Number.isInteger(datos.stockMinimo) ||
      datos.stockMinimo < 0
    ) {
      throw new HttpError(
        400,
        'El stock mínimo debe ser un entero mayor o igual a 0',
      );
    }
  }

  // Stock.
  if (datos.stock !== undefined) {
    if (
      typeof datos.stock !== 'number' ||
      !Number.isInteger(datos.stock) ||
      datos.stock < 0
    ) {
      throw new HttpError(
        400,
        'El stock debe ser un entero mayor o igual a 0',
      );
    }
  }

  // Imagen.
  if (datos.imagen !== undefined) {
    if (
      datos.imagen !== null &&
      typeof datos.imagen !== 'string'
    ) {
      throw new HttpError(400, 'La imagen debe ser un texto o null');
    }

    if (
      typeof datos.imagen === 'string' &&
      datos.imagen.length > 200
    ) {
      throw new HttpError(400, 'La imagen no puede superar los 200 caracteres');
    }
  }

  // Validación de relaciones obligatorias.
  const relaciones = [
    ['proveedor_id', 'proveedor_id'],
    ['categoria_id', 'categoria_id'],
    ['marca_id', 'marca_id'],
    ['unidad_medida_id', 'unidad_medida_id'],
    ['impuesto_id', 'impuesto_id'],
  ] as const;

  for (const [campo, etiqueta] of relaciones) {
    if (datos[campo] !== undefined) {
      parseId(datos[campo], etiqueta);
    }
  }

  // Estado del producto.
  if (
    datos.activo !== undefined &&
    typeof datos.activo !== 'boolean'
  ) {
    throw new HttpError(400, 'El campo activo debe ser booleano');
  }
};


// Busca un producto por ID o lanza un error 404.
const buscarOFallar = async (id: number) => {
  const producto = await Producto.obtener(id);

  if (!producto) {
    throw new HttpError(404, 'Producto no encontrado');
  }

  return producto;
};


// GET colección: transforma los filtros de query string.
const listar = asyncHandler(async (req, res) => {
  const categoriaId = numOpcional(req.query.categoria_id, 'categoria_id');
  const proveedorId = numOpcional(req.query.proveedor_id, 'proveedor_id');
  const marcaId = numOpcional(req.query.marca_id, 'marca_id');
  const unidadMedidaId = numOpcional(
    req.query.unidad_medida_id,
    'unidad_medida_id',
  );
  const impuestoId = numOpcional(req.query.impuesto_id, 'impuesto_id');

  const precioMin = numOpcional(req.query.precio_min, 'precio_min');
  const precioMax = numOpcional(req.query.precio_max, 'precio_max');

  if (
    precioMin !== undefined &&
    precioMax !== undefined &&
    precioMin > precioMax
  ) {
    throw new HttpError(
      400,
      'El precio mínimo no puede ser mayor al precio máximo',
    );
  }

  let activo: boolean | undefined;

  if (req.query.activo !== undefined) {
    if (
      req.query.activo !== 'true' &&
      req.query.activo !== 'false'
    ) {
      throw new HttpError(
        400,
        'El filtro activo debe ser true o false',
      );
    }

    activo = req.query.activo === 'true';
  }

  const filtros = {
    ...(categoriaId !== undefined && { categoria_id: categoriaId }),
    ...(proveedorId !== undefined && { proveedor_id: proveedorId }),
    ...(marcaId !== undefined && { marca_id: marcaId }),
    ...(unidadMedidaId !== undefined && {
      unidad_medida_id: unidadMedidaId,
    }),
    ...(impuestoId !== undefined && { impuesto_id: impuestoId }),
    ...(precioMin !== undefined && { precio_min: precioMin }),
    ...(precioMax !== undefined && { precio_max: precioMax }),
    ...(activo !== undefined && { activo }),
    ...(typeof req.query.q === 'string' && { q: req.query.q }),
  };

  res.json(await Producto.listar(filtros));
});


// GET por ID.
const obtener = asyncHandler(async (req, res) => {
  res.json(await buscarOFallar(parseId(req.params.id)));
});


// Productos con stock bajo.
const stockBajo = asyncHandler(async (req, res) => {
  const limite = numOpcional(req.query.limite, 'limite') ?? 20;

  res.json(await Producto.stockBajo(limite));
});


// Resumen de productos por categoría.
const resumenPorCategoria = asyncHandler(async (req, res) => {
  res.json(await Producto.resumenPorCategoria());
});


// POST: valida y crea un producto.
const crear = asyncHandler(async (req, res) => {
  validarBody(req.body);

  const id = await Producto.crear(req.body);

  res.status(201).json(await Producto.obtener(id));
});


// PUT: actualización completa.
const actualizar = asyncHandler(async (req, res) => {
  const id = parseId(req.params.id);

  validarBody(req.body);

  await buscarOFallar(id);

  await Producto.actualizar(id, req.body);

  res.json(await Producto.obtener(id));
});


// DELETE: elimina un producto existente.
const eliminar = asyncHandler(async (req, res) => {
  const id = parseId(req.params.id);

  await buscarOFallar(id);

  await Producto.eliminar(id);

  res.json({
    mensaje: 'Producto eliminado correctamente',
  });
});


export {
  listar,
  obtener,
  stockBajo,
  resumenPorCategoria,
  crear,
  actualizar,
  eliminar,
};
