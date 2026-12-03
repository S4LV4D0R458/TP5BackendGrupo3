
// controllers/proveedores.controller.ts

import * as Proveedor from '../models/proveedores.model.js';
import {
  HttpError,
  asyncHandler,
  parseId,
  requerir
} from '../utils/http.js';

// ===============================
// CAMPOS PERMITIDOS
// ===============================

const CAMPOS_PERMITIDOS = [
  'nombre',
  'contacto',
  'telefono',
  'email',
  'direccion',
  'ciudad',
  'activo',
  'cuit',
  'provincia',
  'pais',
  'codigoPostal',
  'notas',
  'plazoEntrega',
  'diasEntrega',
  'condicionFiscal'
];

const CAMPOS_TEXTO = [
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
  'condicionFiscal'
];

const CAMPOS_NUMERICOS = [
  'plazoEntrega',
  'diasEntrega'
];

// Campos obligatorios al crear un proveedor.
const CAMPOS_REQUERIDOS = [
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
];

// ===============================
// BUSCAR O FALLAR
// ===============================

const buscarOFallar = async (id: number) => {
  const proveedor = await Proveedor.obtener(id);

  if (!proveedor) {
    throw new HttpError(404, 'Proveedor no encontrado');
  }

  return proveedor;
};

// ===============================
// VALIDACIONES
// ===============================

// Comprueba propiedades permitidas y tipos de datos.
const validarCampos = (body: Record<string, unknown>) => {
  const camposEnviados = Object.keys(body);

  // Rechazar propiedades desconocidas.
  const camposNoPermitidos = camposEnviados.filter(
    (campo) => !CAMPOS_PERMITIDOS.includes(campo)
  );

  if (camposNoPermitidos.length) {
    throw new HttpError(
      400,
      `Campos no permitidos: ${camposNoPermitidos.join(', ')}`
    );
  }

  // Validar textos.
  for (const campo of CAMPOS_TEXTO) {
    const valor = body[campo];

    if (
      valor !== undefined &&
      (typeof valor !== 'string' || valor.trim() === '')
    ) {
      throw new HttpError(
        400,
        `El campo ${campo} debe ser un texto no vacío`
      );
    }
  }

  // Validar notas: admite null y texto vacío.
  if (
    body.notas !== undefined &&
    body.notas !== null &&
    typeof body.notas !== 'string'
  ) {
    throw new HttpError(
      400,
      'El campo notas debe ser un texto o null'
    );
  }

  // Validar campos numéricos enteros.
  for (const campo of CAMPOS_NUMERICOS) {
    const valor = body[campo];

    if (
      valor !== undefined &&
      (!Number.isInteger(valor) || Number(valor) < 0)
    ) {
      throw new HttpError(
        400,
        `El campo ${campo} debe ser un número entero no negativo`
      );
    }
  }

  // Validar activo.
  if (
    body.activo !== undefined &&
    typeof body.activo !== 'boolean'
  ) {
    throw new HttpError(
      400,
      'El campo activo debe ser true o false'
    );
  }
};

// ===============================
// LISTAR PROVEEDORES
// ===============================

const listar = asyncHandler(async (req, res) => {
  const { ciudad, q } = req.query;

  res.json(
    await Proveedor.listar({
      ciudad,
      q
    })
  );
});

// ===============================
// OBTENER PROVEEDOR
// ===============================

const obtener = asyncHandler(async (req, res) => {
  const id = parseId(req.params.id);

  res.json(await buscarOFallar(id));
});

// ===============================
// PRODUCTOS DEL PROVEEDOR
// ===============================

const productosDe = asyncHandler(async (req, res) => {
  const id = parseId(req.params.id);

  await buscarOFallar(id);

  res.json(await Proveedor.productosDe(id));
});

// ===============================
// CREAR PROVEEDOR
// ===============================

const crear = asyncHandler(async (req, res) => {
  requerir(req.body, CAMPOS_REQUERIDOS);

  validarCampos(req.body);

  const id = await Proveedor.crear(req.body);

  res.status(201).json({
    mensaje: 'Proveedor creado correctamente',
    proveedor: await buscarOFallar(id)
  });
});

// ===============================
// ACTUALIZAR PROVEEDOR
// ===============================

const actualizar = asyncHandler(async (req, res) => {
  const id = parseId(req.params.id);

  // No permitir solicitudes vacías.
  if (
    !req.body ||
    typeof req.body !== 'object' ||
    Array.isArray(req.body) ||
    Object.keys(req.body).length === 0
  ) {
    throw new HttpError(
      400,
      'Debe proporcionar al menos un campo para actualizar'
    );
  }

  // Validar campos y tipos.
  validarCampos(req.body);

  // Comprobar existencia.
  await buscarOFallar(id);

  // Actualizar.
  const proveedor = await Proveedor.actualizar(id, req.body);

  res.json({
    mensaje: 'Proveedor actualizado correctamente',
    proveedor
  });
});

// ===============================
// ELIMINAR PROVEEDOR
// ===============================

const eliminar = asyncHandler(async (req, res) => {
  const id = parseId(req.params.id);

  await buscarOFallar(id);

  await Proveedor.eliminar(id);

  res.json({
    mensaje: 'Proveedor eliminado correctamente'
  });
});

// ===============================
// EXPORTACIONES
// ===============================

export {
  listar,
  obtener,
  productosDe,
  crear,
  actualizar,
  eliminar
};
