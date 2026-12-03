
import * as Envios from '../models/envios.model.js';
import * as Pedido from '../models/pedidos.model.js';
import * as CompaniaEnvio from '../models/companiasEnvio.model.js';
import { HttpError, asyncHandler, parseId, requerir } from '../utils/http.js';
import { EstadoPedido } from '../generated/prisma/client.js';

// Validación del estado del envío.
const validarEstado = (estado: EstadoPedido | undefined) => {
  if (
    estado !== undefined &&
    !Object.values(EstadoPedido).includes(estado)
  ) {
    throw new HttpError(400, 'El estado del envío no es válido');
  }
};

// Busca un pedido por ID o lanza un error 404.
const buscarPedidoOFallar = async (pedidoId: number) => {
  const pedido = await Pedido.obtener(pedidoId);
  if (!pedido) throw new HttpError(404, 'Pedido no encontrado');
  return pedido;
};

// Busca una compañía de envío por ID o lanza un error 404.
const buscarCompaniaOFallar = async (companiaEnvioId: number) => {
  const compania = await CompaniaEnvio.obtener(companiaEnvioId);
  if (!compania) throw new HttpError(404, 'Compañía de envío no encontrada');
  return compania;
};

// GET colección: lista todos los envíos.
const listar = asyncHandler(async (req, res) => {
  res.json(await Envios.listar());
});

// GET por ID: obtiene un envío específico.
const obtener = asyncHandler(async (req, res) => {
  const id = parseId(req.params.id, 'id');

  res.json(await Envios.obtener(id));
});

// GET por pedido: comprueba primero el pedido y después lista sus envíos.
const obtenerPorPedido = asyncHandler(async (req, res) => {
  const pedidoId = parseId(req.params.pedidoId, 'pedidoId');

  await buscarPedidoOFallar(pedidoId);

  res.json(await Envios.obtenerPorPedido(pedidoId));
});

// POST: valida los datos y registra un nuevo envío.
const crear = asyncHandler(async (req, res) => {
  requerir(req.body, ['pedidoId', 'companiaEnvioId']);

  const pedidoId = parseId(req.body.pedidoId, 'pedidoId');
  const companiaEnvioId = parseId(req.body.companiaEnvioId, 'companiaEnvioId');

  validarEstado(req.body.estado);

  await buscarPedidoOFallar(pedidoId);
  await buscarCompaniaOFallar(companiaEnvioId);

  const id = await Envios.crear({
    pedidoId,
    companiaEnvioId,
    ...(req.body.estado !== undefined && { estado: req.body.estado })
  });

  res.status(201).json(await Envios.obtener(id));
});

// PUT: actualiza los datos de un envío.
const actualizar = asyncHandler(async (req, res) => {
  const id = parseId(req.params.id, 'id');

  requerir(req.body, ['pedidoId', 'companiaEnvioId']);

  const pedidoId = parseId(req.body.pedidoId, 'pedidoId');
  const companiaEnvioId = parseId(req.body.companiaEnvioId, 'companiaEnvioId');

  validarEstado(req.body.estado);

  await Envios.obtener(id);
  await buscarPedidoOFallar(pedidoId);
  await buscarCompaniaOFallar(companiaEnvioId);

  await Envios.actualizar(id, {
    pedidoId,
    companiaEnvioId,
    ...(req.body.estado !== undefined && { estado: req.body.estado })
  });

  res.json(await Envios.obtener(id));
});

// DELETE: elimina un envío.
const eliminar = asyncHandler(async (req, res) => {
  const id = parseId(req.params.id, 'id');

  await Envios.obtener(id);
  await Envios.eliminar(id);

  res.json({ mensaje: 'Envío eliminado correctamente' });
});

export { listar, obtener, obtenerPorPedido, crear, actualizar, eliminar };
