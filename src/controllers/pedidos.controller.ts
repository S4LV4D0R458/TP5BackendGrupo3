
import * as Pedido from '../models/pedidos.model.js';
import type { EstadoPedido } from '../generated/prisma/client.js';
import {
  HttpError,
  asyncHandler,
  parseId,
  numOpcional,
  requerir
} from '../utils/http.js';

const ESTADOS: EstadoPedido[] = [
  'pendiente',
  'enviado',
  'entregado',
  'cancelado',
];

interface ItemPedidoBody {
  producto_id: number;
  cantidad: number;
  descuento?: number;
}

interface CrearPedidoBody {
  cliente_id: number;
  empleado_id: number;
  compania_envio_id: number;
  fecha_entrega: string;
  direccion_entrega: string;
  observaciones?: string;
  costo_envio?: number;
  items: ItemPedidoBody[];
}

// Busca un pedido por ID o devuelve un error 404.
const buscarOFallar = async (id: number) => {
  const pedido = await Pedido.obtener(id);

  if (!pedido) {
    throw new HttpError(404, 'Pedido no encontrado');
  }

  return pedido;
};

// Comprueba que una fecha sea válida.
const validarFecha = (fecha: unknown, nombreCampo: string): string => {
  if (
    typeof fecha !== 'string' ||
    fecha.trim() === '' ||
    !Number.isFinite(Date.parse(fecha))
  ) {
    throw new HttpError(
      400,
      `El campo ${nombreCampo} debe ser una fecha válida`,
    );
  }

  return fecha;
};

// Valida que un valor sea un número finito no negativo.
const validarNumeroNoNegativo = (
  valor: unknown,
  nombreCampo: string,
): number => {
  if (
    typeof valor !== 'number' ||
    !Number.isFinite(valor) ||
    valor < 0
  ) {
    throw new HttpError(
      400,
      `El campo ${nombreCampo} debe ser un número mayor o igual a 0`,
    );
  }

  return valor;
};

// Lista pedidos con filtros opcionales.
const listar = asyncHandler(async (req, res) => {
  const estadoQuery = req.query.estado;

  // Validar estado.
  if (
    estadoQuery !== undefined &&
    (
      typeof estadoQuery !== 'string' ||
      !ESTADOS.includes(estadoQuery as EstadoPedido)
    )
  ) {
    throw new HttpError(
      400,
      `Estado inválido. Valores posibles: ${ESTADOS.join(', ')}`,
    );
  }

  // Validar fechas.
  const desde =
    req.query.desde !== undefined
      ? validarFecha(req.query.desde, 'desde')
      : undefined;

  const hasta =
    req.query.hasta !== undefined
      ? validarFecha(req.query.hasta, 'hasta')
      : undefined;

  if (
    desde !== undefined &&
    hasta !== undefined &&
    new Date(desde) > new Date(hasta)
  ) {
    throw new HttpError(
      400,
      'La fecha desde no puede ser posterior a la fecha hasta',
    );
  }

  // Validar filtros numéricos.
  const clienteId = numOpcional(req.query.cliente_id, 'cliente_id');
  const empleadoId = numOpcional(req.query.empleado_id, 'empleado_id');

  const pedidos = await Pedido.listar({
    ...(clienteId !== undefined && { cliente_id: clienteId }),
    ...(empleadoId !== undefined && { empleado_id: empleadoId }),
    ...(estadoQuery !== undefined && {
      estado: estadoQuery as EstadoPedido,
    }),
    ...(desde !== undefined && { desde }),
    ...(hasta !== undefined && { hasta }),
  });

  res.json(pedidos);
});

// Obtiene un pedido por su ID.
const obtener = asyncHandler(async (req, res) => {
  const id = parseId(req.params.id);

  const pedido = await buscarOFallar(id);

  res.json(pedido);
});

// Crea un nuevo pedido.
const crear = asyncHandler(async (req, res) => {
  // Comprobar campos obligatorios.
  requerir(req.body, [
    'cliente_id',
    'empleado_id',
    'compania_envio_id',
    'fecha_entrega',
    'direccion_entrega',
    'items',
  ]);

  const body = req.body as CrearPedidoBody;

  // Validar IDs de las relaciones.
  const clienteId = parseId(body.cliente_id, 'cliente_id');
  const empleadoId = parseId(body.empleado_id, 'empleado_id');
  const companiaEnvioId = parseId(
    body.compania_envio_id,
    'compania_envio_id',
  );

  // Validar fecha de entrega.
  const fechaEntrega = validarFecha(
    body.fecha_entrega,
    'fecha_entrega',
  );

  // Validar dirección.
  if (
    typeof body.direccion_entrega !== 'string' ||
    body.direccion_entrega.trim() === ''
  ) {
    throw new HttpError(
      400,
      'La dirección de entrega es obligatoria',
    );
  }

  // Validar observaciones.
  if (
    body.observaciones !== undefined &&
    typeof body.observaciones !== 'string'
  ) {
    throw new HttpError(
      400,
      'Las observaciones deben ser un texto válido',
    );
  }

  // Validar costo de envío.
  const costoEnvio =
    body.costo_envio !== undefined
      ? validarNumeroNoNegativo(body.costo_envio, 'costo_envio')
      : undefined;

  // Validar arreglo de productos.
  if (!Array.isArray(body.items) || body.items.length === 0) {
    throw new HttpError(
      400,
      'items debe ser un arreglo con al menos un producto',
    );
  }

  // Validar que no existan productos duplicados.
  const productos = body.items.map((item) => item?.producto_id);

  if (new Set(productos).size !== productos.length) {
    throw new HttpError(
      400,
      'No se permiten productos duplicados en un pedido',
    );
  }

  // Validar cada detalle.
  for (const item of body.items) {
    if (!item || typeof item !== 'object') {
      throw new HttpError(400, 'Cada item debe ser un objeto válido');
    }

    parseId(item.producto_id, 'producto_id');

    if (
      !Number.isInteger(item.cantidad) ||
      item.cantidad <= 0
    ) {
      throw new HttpError(
        400,
        'La cantidad de cada item debe ser un entero mayor a 0',
      );
    }

    if (
      item.descuento !== undefined &&
      (
        typeof item.descuento !== 'number' ||
        !Number.isFinite(item.descuento) ||
        item.descuento < 0 ||
        item.descuento > 1
      )
    ) {
      throw new HttpError(
        400,
        'El descuento debe estar entre 0 y 1 (ej: 0.10 = 10%)',
      );
    }
  }

  // Preparar datos validados para el modelo.
  const datos: CrearPedidoBody = {
    cliente_id: clienteId,
    empleado_id: empleadoId,
    compania_envio_id: companiaEnvioId,
    fecha_entrega: fechaEntrega,
    direccion_entrega: body.direccion_entrega.trim(),
    ...(body.observaciones !== undefined && {
      observaciones: body.observaciones,
    }),
    ...(costoEnvio !== undefined && {
      costo_envio: costoEnvio,
    }),
    items: body.items,
  };

  // Crear pedido y recuperar su representación completa.
  const id = await Pedido.crear(datos);
  const pedido = await buscarOFallar(id);

  res.status(201).json(pedido);
});

// Actualiza el estado de un pedido.
const actualizarEstado = asyncHandler(async (req, res) => {
  const id = parseId(req.params.id);

  requerir(req.body, ['estado']);

  const estado = req.body.estado;

  // Validar estado recibido.
  if (
    typeof estado !== 'string' ||
    !ESTADOS.includes(estado as EstadoPedido)
  ) {
    throw new HttpError(
      400,
      `Estado inválido. Valores posibles: ${ESTADOS.join(', ')}`,
    );
  }

  // Comprobar existencia del pedido.
  const pedidoActual = await buscarOFallar(id);

  // No permitir modificar pedidos cancelados.
  if (pedidoActual.estado === 'cancelado') {
    throw new HttpError(
      400,
      'No se puede cambiar el estado de un pedido cancelado',
    );
  }

  // Actualizar estado.
  await Pedido.actualizarEstado(
    id,
    estado as EstadoPedido,
  );

  res.json(await Pedido.obtener(id));
});

// Elimina un pedido existente.
const eliminar = asyncHandler(async (req, res) => {
  const id = parseId(req.params.id);

  await buscarOFallar(id);

  await Pedido.eliminar(id);

  res.json({
    mensaje: 'Pedido eliminado correctamente',
  });
});

// Genera reporte de ventas agrupadas por cliente.
const reportePorCliente = asyncHandler(async (_req, res) => {
  const reporte = await Pedido.reportePorCliente();

  res.json(reporte);
});

// Genera reporte de ventas agrupadas por empleado.
const reportePorEmpleado = asyncHandler(async (_req, res) => {
  const reporte = await Pedido.reportePorEmpleado();

  res.json(reporte);
});

export {
  listar,
  obtener,
  crear,
  actualizarEstado,
  eliminar,
  reportePorCliente,
  reportePorEmpleado,
};
