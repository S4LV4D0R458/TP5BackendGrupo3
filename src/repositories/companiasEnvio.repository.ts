import { domainToASCII } from 'node:url';
import { prisma } from '../config/prisma.js';
import { Prisma } from '../generated/prisma/client.js';
import { HttpError } from '../utils/http.js';

interface DatosCompaniaEnvio {
  nombre: string;
  telefono: string;
  email: string;
  codigoPostal: string;
  razonSocial: string;
  ciudad: string;
  direccion: string;
  imagen: string
} 

function manejarErrorPrisma(e: unknown): never {
  
// Borra el registro indicado; la base rechaza el borrado si existen referencias obligatorias.
  if (e instanceof Prisma.PrismaClientKnownRequestError) {
    if (e.code === 'P2025') { // No existe
      throw new HttpError(404, 'Compañía de envío no encontrada');
    }

    if (e.code === 'P2002') { // Restricción única
      throw new HttpError(409, 'Ese dato ya está registrado');
    }

    if (e.code === 'P2003' || e.code === 'P2014') { // Restricción de clave foránea y violación de una relación obligatoria
      throw new HttpError(
        409,
        'No se puede eliminar la compañía porque está asociada a uno o más pedidos',
      );
    }
  }

  throw new HttpError(500, 'Error al procesar la compañía de envío');
}

// Lista únicamente los campos públicos y ordena por nombre.
async function listar() {
  try {
    return await prisma.companiaEnvio.findMany({
      select: {
        id: true,
        nombre: true,
        codigoPostal: true,
        razonSocial: true,
        telefono: true,
        email: true,
        ciudad: true,
        direccion: true,
        imagen: true,
        createdAt: true,
        updatedAt: true
      },
      orderBy: {
        nombre: 'asc'
      }
    });
  } catch (e) {
    throw new HttpError(500, 'Error al cargar las compañías de envío');
  }
}

// Busca una compañía y distingue ausencia de errores internos.
async function obtener(id: number) {
  try {
    const compania = await prisma.companiaEnvio.findUnique({
      where: { id },
      select: {
        id: true,
        nombre: true,
        codigoPostal: true,
        razonSocial: true,
        telefono: true,
        email: true,
        ciudad: true,
        direccion: true,
        imagen: true,
        createdAt: true,
        updatedAt: true
      }
    });

    if (!compania) {
      throw new HttpError(404, 'Compañía de envío no encontrada');
    }

    return compania;
  } catch (e) {
    if (e instanceof HttpError) throw e;
    manejarErrorPrisma(e);
  }
}

// Inserta la compañía y devuelve su ID.
async function crear(datos: DatosCompaniaEnvio) {
  try {
    const compania = await prisma.companiaEnvio.create({
      data: {
        ...datos
      },
      select: {
        id: true
      }
    });

    return compania.id;
  } catch (e) {
    manejarErrorPrisma(e);
  }
}

// Reemplaza los datos editables de la compañía.
async function actualizar(id: number, datos: DatosCompaniaEnvio) {
  try {
    return await prisma.companiaEnvio.update({
      where: { id },
      data: {
        ...datos
      }
    });
  } catch (e) {
    manejarErrorPrisma(e);
  }
}

// Elimina la compañía; los errores por pedidos asociados se traducen en manejarErrorPrisma.
async function eliminar(id: number) {
  try {
    await prisma.companiaEnvio.delete({
      where: { id }
    });
  } catch (e) {
    manejarErrorPrisma(e);
  }
}

export { listar, obtener, crear, actualizar, eliminar };