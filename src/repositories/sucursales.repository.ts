import { prisma } from '../config/prisma.js';
import { HttpError } from '../utils/http.js';

interface FiltrosSucursal {
  ciudad?: unknown;
  q?: unknown;
}

interface DatosSucursal {
  nombre: string;
  direccion: string;
  ciudad: string;
  email: string;
  codigo_postal: number;
  provincia: string;
  pais: string;
  responsable: string;

}

const SeleccionarSucursal = {
  id: true,
  nombre: true,
  direccion: true,
  ciudad: true,
  email: true,
  codigo_postal: true,
  provincia: true,
  pais: true,
  responsable: true,
} as const;

async function listar() {
    try {
        return await prisma.sucursal.findMany({
            select: SeleccionarSucursal,
            orderBy: { nombre: 'asc' }
        });
    } catch (error) {
        throw new HttpError(500, 'Error al cargar la lista de sucursales');
    }
}

async function obtener(id: number) {
    try {
        return await prisma.sucursal.findUnique({
            where: { id }
        });
        if (!sucursal) {
            throw new HttpError(404, 'Sucursal no encontrada');
        }   
    } catch (error) {
        throw new HttpError(500, 'Error al obtener la sucursal');
    }   
}

async function crear(datos: DatosSucursal) {
    try {
        const sucursal = await prisma.sucursal.create({
            data: {
                nombre: datos.nombre,
                direccion: datos.direccion,
                ciudad: datos.ciudad,
                email: datos.email,
                codigo_postal: datos.codigo_postal,
                provincia: datos.provincia,
                pais: datos.pais,
                responsable: datos.responsable
            }
        });
        return sucursal;
    } catch (error) {
        throw new HttpError(500, 'Error al crear la sucursal');
    }
}

async function actualizar(id: number, datos: DatosSucursal) {
    try {
        const sucursal = await prisma.sucursal.update({
            where: { id },
            data: {
                nombre: datos.nombre,
                responsable: datos.responsable,
                direccion: datos.direccion ?? null,
                ciudad: datos.ciudad ?? null,
                email: datos.email ?? null,
                codigo_postal: datos.codigo_postal ?? null,
                provincia: datos.provincia ?? null,
                pais: datos.pais ?? null
            }
        });
        return sucursal;
    } catch (error) {
        throw new HttpError(500, 'Error al actualizar la sucursal');
    }
}


export { listar, obtener, crear, actualizar };