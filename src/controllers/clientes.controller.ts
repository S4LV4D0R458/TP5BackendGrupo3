import * as Cliente from '../models/clientes.model.js';
import { HttpError, asyncHandler, parseId, requerir } from '../utils/http.js';

const CAMPOS_CLIENTE = [
  'nombre',
  'apellido',
  'empresa',
  'telefono',
  'cuilCuit',
  'email',
  'direccion',
  'ciudad',
  'codigoPostal',
  'DNI',
  'razonSocial',
  'saldoCuentaCorriente',
  'limiteCredito',
  'provincia',
  'pais',
  'activo'
];

const CAMPOS_OBLIGATORIOS = [
  'nombre',
  'telefono',
  'cuilCuit',
  'email',
  'direccion',
  'ciudad',
  'codigoPostal',
  'DNI',
  'provincia',
  'pais'
];

const CAMPOS_TEXTO = [
  'apellido',
  'empresa',
  'telefono',
  'cuilCuit',
  'email',
  'direccion',
  'ciudad',
  'codigoPostal',
  'DNI',
  'razonSocial',
  'provincia',
  'pais'
];

const validarDatosCliente = (body: unknown, esCreacion = false) => {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    throw new HttpError(400, 'El cuerpo de la solicitud debe ser un objeto JSON');
  }

  const datos = body as Record<string, unknown>;

  if (esCreacion) {
    requerir(datos, CAMPOS_OBLIGATORIOS);
  }

  const camposNoPermitidos = Object.keys(datos).filter(
    (campo) => !CAMPOS_CLIENTE.includes(campo)
  );
  if (camposNoPermitidos.length) {
    throw new HttpError(400, `Campos no permitidos: ${camposNoPermitidos.join(', ')}`);
  }

  if (Object.keys(datos).length === 0) {
    throw new HttpError(400, 'Debe proporcionar al menos un campo para procesar');
  }

  if (
    datos.nombre !== undefined &&
    (typeof datos.nombre !== 'string' || datos.nombre.trim() === '')
  ) {
    throw new HttpError(400, 'El campo nombre debe ser un texto no vacío');
  }

  for (const campo of CAMPOS_TEXTO) {
    const valor = datos[campo];
    if (valor !== undefined && valor !== null && typeof valor !== 'string') {
      throw new HttpError(400, `El campo ${campo} debe ser texto o null`);
    }
  }

  for (const campo of ['saldoCuentaCorriente', 'limiteCredito']) {
    const valor = datos[campo];
    if (
      valor !== undefined &&
      valor !== null &&
      !(
        typeof valor === 'number' ||
        (typeof valor === 'string' && valor.trim() !== '')
      )
    ) {
      throw new HttpError(400, `El campo ${campo} debe ser un número válido`);
    }

    if (valor !== undefined && valor !== null && !Number.isFinite(Number(valor))) {
      throw new HttpError(400, `El campo ${campo} debe contener un número válido`);
    }
  }

  if (datos.activo !== undefined && typeof datos.activo !== 'boolean') {
    throw new HttpError(400, 'El campo activo debe ser booleano');
  }
};

const requerirParametro = (valor: unknown, campo: string) => {
  if (typeof valor !== 'string' || valor.trim() === '') {
    throw new HttpError(400, `Debe proporcionar ${campo}`);
  }
  return valor;
};

const buscarOFallar = async (id: number) => {
  const cliente = await Cliente.obtener(id);
  if (!cliente) throw new HttpError(404, 'Cliente no encontrado');
  return cliente;
};

const listar = asyncHandler(async (_req, res) => {
  res.json(await Cliente.listar());
});

const obtener = asyncHandler(async (req, res) => {
  res.json(await Cliente.obtener(parseId(req.params.id)));
});

const obtenerCuit = asyncHandler(async (req, res) => {
  const cuilCuit = requerirParametro(req.params.cuilCuit, 'un CUIT/CUIL');
  res.json(await Cliente.obtenerCuit(cuilCuit));
});

const obtenerDNI = asyncHandler(async (req, res) => {
  const DNI = requerirParametro(req.params.DNI, 'un DNI');
  res.json(await Cliente.obtenerDNI(DNI));
});

const obtenerEMAIL = asyncHandler(async (req, res) => {
  const email = requerirParametro(req.params.email, 'un email');
  res.json(await Cliente.obtenerEMAIL(email));
});

const obtenerEliminados = asyncHandler(async (req, res) => {
  res.json(await Cliente.obtenerEliminados(parseId(req.params.id)));
});

const obtenerRelaciones = asyncHandler(async (req, res) => {
  res.json(await Cliente.obtenerRelaciones(parseId(req.params.id)));
});

const crear = asyncHandler(async (req, res) => {
  validarDatosCliente(req.body, true);
  const id = await Cliente.crear(req.body);
  res.status(201).json(await Cliente.obtener(id));
});

const actualizar = asyncHandler(async (req, res) => {
  const id = parseId(req.params.id);
  validarDatosCliente(req.body);
  await buscarOFallar(id);
  await Cliente.actualizar(id, req.body);
  res.json(await Cliente.obtener(id));
});

const eliminar = asyncHandler(async (req, res) => {
  const id = parseId(req.params.id);
  await buscarOFallar(id);
  await Cliente.eliminar(id);
  res.json({ mensaje: 'Cliente eliminado correctamente' });
});

const restaurar = asyncHandler(async (req, res) => {
  const id = parseId(req.params.id);
  const cliente = await Cliente.restaurar(id);
  res.json({ mensaje: 'Cliente restaurado correctamente', cliente });
});

export {
  listar,
  obtener,
  obtenerEliminados,
  obtenerCuit,
  obtenerDNI,
  obtenerEMAIL,
  obtenerRelaciones,
  crear,
  actualizar,
  eliminar,
  restaurar
};
