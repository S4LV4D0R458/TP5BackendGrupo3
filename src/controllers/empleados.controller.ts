
import * as Empleado from '../models/empleados.model.js';
import {
  HttpError,
  asyncHandler,
  parseId,
  requerir,
} from '../utils/http.js';

import type {
  DatosEmpleadoParcial,
} from '../models/empleados.model.js';

// Campos obligatorios para crear o reemplazar un empleado.
const camposObligatorios = [
  'nombre',
  'apellido',
  'cargo',
  'email',
  'telefono',
  'DNI',
  'direccion',
  'provincia',
  'edad',
  'cuil',
  'fecha_ingreso',
];

// Campos que pueden modificarse desde la API.
const camposPermitidos = [
  ...camposObligatorios,
  'salario',
  'activo',
];

// Busca un empleado por ID.
const buscarOFallar = async (id: number) => {
  const empleado = await Empleado.obtener(id);

  if (!empleado) {
    throw new HttpError(404, 'Empleado no encontrado');
  }

  return empleado;
};

// Valida cadenas de texto obligatorias.
function validarTexto(
  datos: Record<string, unknown>,
  campos: string[],
) {
  for (const campo of campos) {
    const valor = datos[campo];

    if (
      typeof valor !== 'string' ||
      valor.trim() === ''
    ) {
      throw new HttpError(
        400,
        `El campo ${campo} debe ser un texto no vacío`,
      );
    }
  }
}

// Valida los campos de un empleado.
function validarDatos(
  datos: Record<string, unknown>,
  parcial = false,
) {
  const camposEnviados = Object.keys(datos);

  // Comprueba que no existan campos desconocidos.
  const camposNoPermitidos = camposEnviados.filter(
    (campo) => !camposPermitidos.includes(campo),
  );

  if (camposNoPermitidos.length) {
    throw new HttpError(
      400,
      `Campos no permitidos: ${camposNoPermitidos.join(', ')}`,
    );
  }

  if (parcial && camposEnviados.length === 0) {
    throw new HttpError(
      400,
      'Debe enviar al menos un campo para actualizar',
    );
  }

  // Valida los campos de texto.
  const camposTexto = [
    'nombre',
    'apellido',
    'cargo',
    'email',
    'telefono',
    'DNI',
    'direccion',
    'provincia',
    'cuil',
  ];

  validarTexto(
    datos,
    parcial
      ? camposTexto.filter((campo) => datos[campo] !== undefined)
      : camposTexto,
  );

  // Valida el correo electrónico.
  if (datos.email !== undefined) {
    const email = datos.email as string;

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      throw new HttpError(400, 'El email no tiene un formato válido');
    }
  }

  // Valida la edad.
  if (datos.edad !== undefined) {
    if (
      typeof datos.edad !== 'number' ||
      !Number.isInteger(datos.edad) ||
      datos.edad <= 0
    ) {
      throw new HttpError(
        400,
        'La edad debe ser un número entero positivo',
      );
    }

    if (datos.edad < 18) {
      throw new HttpError(400, 'La edad debe ser mayor o igual a 18 años');
    }
  }
  
  // Valida el salario.
  if (datos.salario !== undefined) {
    const salario = String(datos.salario);

    if (
      !/^\d{1,10}(\.\d{1,2})?$/.test(salario)
    ) {
      throw new HttpError(
        400,
        'El salario debe ser un importe positivo con hasta dos decimales',
      );
    }
  }

  // Valida el estado del empleado.
  if (
    datos.activo !== undefined &&
    typeof datos.activo !== 'boolean'
  ) {
    throw new HttpError(
      400,
      'El campo activo debe ser booleano',
    );
  }

  // Valida la fecha de ingreso.
  if (datos.fecha_ingreso !== undefined) {
    const fecha = datos.fecha_ingreso;

    if (
      typeof fecha !== 'string' ||
      !/^\d{4}-\d{2}-\d{2}$/.test(fecha) ||
      Number.isNaN(Date.parse(`${fecha}T00:00:00Z`)) ||
      new Date(`${fecha}T00:00:00Z`).toISOString().slice(0, 10) !== fecha
    ) {
      throw new HttpError(
        400,
        'El campo fecha_ingreso debe tener el formato YYYY-MM-DD y ser una fecha válida',
      );
    }
  }
}

// GET colección: lista los empleados.
const listar = asyncHandler(async (req, res) => {
  res.json(await Empleado.listar());
});

// GET por ID: obtiene un empleado.
const obtener = asyncHandler(async (req, res) => {
  const id = parseId(req.params.id);

  res.json(await buscarOFallar(id));
});

// POST: crea un empleado.
const crear = asyncHandler(async (req, res) => {
  requerir(req.body, camposObligatorios);

  validarDatos(req.body);

  const id = await Empleado.crear(req.body);

  res.status(201).json({
    mensaje: 'Empleado creado correctamente',
    empleado: await Empleado.obtener(id),
  });
});

// PUT: reemplaza todos los datos del empleado.
const actualizar = asyncHandler(async (req, res) => {
  const id = parseId(req.params.id);

  requerir(req.body, camposObligatorios);

  validarDatos(req.body);

  await buscarOFallar(id);

  const empleado = await Empleado.actualizar(id, req.body);

  res.json({
    mensaje: 'Empleado actualizado correctamente',
    empleado,
  });
});

// PATCH: actualiza únicamente los campos enviados.
const actualizarParcial = asyncHandler(async (req, res) => {
  const id = parseId(req.params.id);

  validarDatos(req.body, true);

  await buscarOFallar(id);

  const empleado = await Empleado.actualizarParcial(
    id,
    req.body as DatosEmpleadoParcial,
  );

  res.json({
    mensaje: 'Empleado actualizado correctamente',
    empleado,
  });
});

// DELETE: realiza Soft Delete.
const eliminar = asyncHandler(async (req, res) => {
  const id = parseId(req.params.id);

  await buscarOFallar(id);

  await Empleado.eliminar(id);

  res.json({
    mensaje: 'Empleado eliminado correctamente',
  });
});

export {
  listar,
  obtener,
  crear,
  actualizar,
  actualizarParcial,
  eliminar,
};
