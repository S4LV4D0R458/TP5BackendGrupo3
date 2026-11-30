import { prisma } from '../config/prisma.js';
import { Prisma } from '../generated/prisma/client.js';
import { HttpError } from '../utils/http.js';

interface DatosCliente {
  nombre: string;
  apellido?: string | null;
  empresa?: string | null;
  telefono: string;
  cuilCuit: string;
  email: string;
  direccion: string;
  ciudad: string;
  codigoPostal: string;
  DNI: string;
  razonSocial?: string | null;
  saldoCuentaCorriente?: Prisma.Decimal;
  limiteCredito?: Prisma.Decimal;
  provincia: string;
  pais: string;
  activo?: boolean; 
}

// Lista clientes por nombre y apellido; encapsula fallos de lectura con mensajes de API.
async function listar() {
  try {
    return await prisma.cliente.findMany({
      orderBy: [
        { nombre: 'asc' },
        { apellido: 'asc' }
      ]
    });
  } catch (e) {
    throw new HttpError(500, 'Error al cargar la lista de clientes');
  }
}


// Busca el cliente y diferencia un 404 real de errores inesperados de base de datos.
async function obtener(id: number) {
  try {
    const cliente = await prisma.cliente.findUnique({
      where: { id, deletedAt: null }
    });

    if (!cliente) {
      throw new HttpError(404, 'Cliente no encontrado');
    }

    return cliente;
  } catch (e) {
    if (e instanceof HttpError) throw e;

    throw new HttpError(500, 'Error al obtener el cliente');
  }
}

// Obtener cliente incluyendo eliminados
async function obtenerEliminados(id: number) {
  try {
    const cliente = await prisma.cliente.findUnique({
      where: {id}
    });

    if (!cliente) {
      throw new HttpError(404, "Cliente no encontrado");
    }
    return cliente;
  } catch(error) {
    if (error instanceof HttpError) throw error;

    throw new HttpError(500, "Error al obtener el cliente");
  }
}

// Crea un cliente, normalizando propiedades omitidas a null y traduciendo conflictos conocidos.
async function crear(datos: DatosCliente) {
  try {
    const cliente = await prisma.cliente.create({
      data: {
        ...datos,
        apellido: datos.apellido ?? null,
        empresa: datos.empresa ?? null,
        razonSocial: datos.razonSocial ?? null
      }
    });
    
    return cliente.id;
    // Si se produce un error de base de datos, lo traducimos a un mensaje controlado.
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError) {
      if (error.code === 'P2002') {
        throw new HttpError(409, 'Ya existe un cliente registrado con ese email');
      }
      if (error.code === 'P2000') {
        throw new HttpError(400, 'Uno de los campos supera la longitud permitida');
      }
    }

    throw error;
  }
}


// Actualiza los campos del cliente; los valores omitidos se convierten en null.
async function actualizar(id: number, datos: DatosCliente) {
  await obtener(id)

  try {
    return prisma.cliente.update({
    where: { id },
    data: datos
  });
  } catch (error) {
    throw new HttpError(500, "Error al actualizar el cliente");
  }
}


// Borra el registro indicado; la base rechaza el borrado si existen referencias obligatorias.
// Soft Delete (NO SE ELIMINA POR COMPLETO)
async function eliminar(id: number) {
  try {
      await prisma.cliente.update({
    where: { id },
    data: {
      deletedAt: new Date(),
      activo: false
    }
  });
  } catch(error) {
    throw new HttpError(500, "Error al eliminar el cliente");
  }
}

// RESTAURAR CLIENTE
async function restaurar(id: number) {
  try {
    const cliente = await obtenerEliminados(id);

    if (!cliente.deletedAt) {
      throw new HttpError(400, "El cliente no se eliminó");
    }
    return await prisma.cliente.update({
      where: {id},
      data: {
        deletedAt: null,
        activo: true
      }
    });
  } catch(error) {
    if (error instanceof HttpError) throw error;
    throw new HttpError(500, "Error al restaurar el cliente");
  }
}

// Obtener con relaciones
async function obtenerRelaciones(id: number) {
  try {
    const cliente = await prisma.cliente.findFirst({
      where: {
        id,
        deletedAt: null
      }, include: {
        pedidos: true,
        ventas: true,
        reembolso: true
      }
    });

    if (!cliente) {
      throw new HttpError(404, "No se encuentra el cliente relacionado con sus ventas, pedidos y reembolso");
    }

    return cliente;
  } catch (error) {
    if (error instanceof HttpError) throw error;

    throw new HttpError(500, "Error al buscar el cliente con sus relaciones");
  }
}

// Obtener por cuit
async function obtenerCuit(cuilCuit: string) {
  try {
    const cliente = await prisma.cliente.findFirst({
      where: {
        cuilCuit,
        deletedAt: null
      }
    })

    if (!cliente) {
      throw new HttpError(404, "Cliente no encontrado con ese cuit");
    }

    return cliente;
  } catch (error) {
  if (error instanceof HttpError) throw error;

  throw new HttpError(500, "Error al obtener el cliente por CUIT/CUIL")
}}

// Obtener por EMAIL
async function obtenerEMAIL(email: string) {
  try {
    const cliente = await prisma.cliente.findFirst({
      where: {
        email,
        deletedAt: null
      }
    })

    if (!cliente) {
      throw new HttpError(404, "Cliente no encontrado con ese email");
    }

    return cliente;
  } catch (error) {
    if (error instanceof HttpError) throw error;

    throw new HttpError(500, "Error al obtener el cliente por email");
  }
}

// obtener por DNI
async function obtenerDNI(DNI: string) {
  try {
    const cliente = await prisma.cliente.findFirst({
      where: {
        DNI,
        deletedAt: null
      }
    })

    if (!cliente) {
      throw new HttpError(404, "Cliente no encontrado con ese DNI");
    }

    return cliente;

  } catch (error) {
    if (error instanceof HttpError) throw error;
    
    throw new HttpError(500, "Error al obtener el cliente por DNI");
  }
}


export { listar, obtener, obtenerEliminados, obtenerCuit, obtenerDNI, obtenerEMAIL, obtenerRelaciones, crear, actualizar, eliminar, restaurar };