
import { prisma } from '../config/prisma.js';
import { Prisma, EstadoPedido } from '../generated/prisma/client.js';
import { HttpError } from '../utils/http.js';

interface DatosEnvio {
  pedidoId: number;
  companiaEnvioId: number;
  estado?: EstadoPedido;
}

// Maneja los errores de Prisma relacionados con los envíos.
function manejarErrorPrisma(e: unknown): never {

  if (e instanceof Prisma.PrismaClientKnownRequestError) {
    switch (e.code) {
      case 'P2025':
        throw new HttpError(404, 'Envío no encontrado');

      case 'P2002':
        throw new HttpError(409, 'Ese envío ya está registrado');

      case 'P2003':
      case 'P2014':
        throw new HttpError(409, 'No se puede procesar el envío porque existen problemas con sus relaciones');
    }
  }

  throw new HttpError(500, 'Error al procesar el envío');
}

// Lista todos los envíos con sus relaciones.
async function listar() {
  try {
    return await prisma.envios.findMany({
      select: {
        id: true,
        pedidoId: true,
        fechaEnvio: true,
        estado: true,
        companiaEnvioId: true,
        createdAt: true,
        updatedAt: true,
        pedido: true,
        companiaEnvio: true
      },
      orderBy: {
        fechaEnvio: 'desc'
      }
    });
  } catch (e) {
    throw new HttpError(500, 'Error al cargar los envíos');
  }
}

// Busca un envío por su ID.
async function obtener(id: number) {
  try {
    const envio = await prisma.envios.findUnique({
      where: { id },
      select: {
        id: true,
        pedidoId: true,
        fechaEnvio: true,
        estado: true,
        companiaEnvioId: true,
        createdAt: true,
        updatedAt: true,
        pedido: true,
        companiaEnvio: true
      }
    });

    if (!envio) {
      throw new HttpError(404, 'Envío no encontrado');
    }

    return envio;
  } catch (e) {
    if (e instanceof HttpError) throw e;
    manejarErrorPrisma(e);
  }
}

// Lista los envíos correspondientes a un pedido.
async function obtenerPorPedido(pedidoId: number) {
  try {
    return await prisma.envios.findMany({
      where: { pedidoId },
      select: {
        id: true,
        pedidoId: true,
        fechaEnvio: true,
        estado: true,
        companiaEnvioId: true,
        createdAt: true,
        updatedAt: true,
        companiaEnvio: true
      },
      orderBy: {
        fechaEnvio: 'desc'
      }
    });
  } catch (e) {
    throw new HttpError(500, 'Error al cargar los envíos del pedido');
  }
}

// Inserta un envío y devuelve su ID.
async function crear(datos: DatosEnvio) {
  try {
    const envio = await prisma.envios.create({
      data: {
        pedidoId: datos.pedidoId,
        companiaEnvioId: datos.companiaEnvioId,
        ...(datos.estado !== undefined && { estado: datos.estado })
      },
      select: {
        id: true
      }
    });

    return envio.id;
  } catch (e) {
    manejarErrorPrisma(e);
  }
}

// Actualiza los datos editables del envío.
async function actualizar(id: number, datos: DatosEnvio) {
  try {
    return await prisma.envios.update({
      where: { id },
      data: {
        pedidoId: datos.pedidoId,
        companiaEnvioId: datos.companiaEnvioId,
        ...(datos.estado !== undefined && { estado: datos.estado })
      }
    });
  } catch (e) {
    manejarErrorPrisma(e);
  }
}

// Elimina un envío.
async function eliminar(id: number) {
  try {
    await prisma.envios.delete({
      where: { id }
    });
  } catch (e) {
    manejarErrorPrisma(e);
  }
}

export {
  listar,
  obtener,
  obtenerPorPedido,
  crear,
  actualizar,
  eliminar
};
