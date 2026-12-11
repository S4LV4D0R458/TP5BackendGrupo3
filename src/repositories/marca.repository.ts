import { prisma } from '../config/prisma.js';
import { Prisma } from '../generated/prisma/client.js';
import { HttpError } from '../utils/http.js';

// Datos para registrar una marca
interface DatosMarca {
    nombre: string;
    imagen: string;
    descripcion: string;
}

type DatosActualizarMarca = Partial<DatosMarca>;

// Listado de marcas
async function listar() {
    try {
        const marcas = await prisma.marca.findMany({
            select: {
                id: true,
                nombre: true,
                imagen: true,
                descripcion: true,
                createdAt: true,
                updatedAt: true,
                productos: true
            },
            orderBy: {
                nombre: 'asc'
            }
        });

        return marcas;
    } catch (error) {
        if (error instanceof HttpError) throw error;
        throw new HttpError(500, "Error al cargar las marcas");
    }
}

// Obtener una marca por ID
async function obtener(id: number) {
    try {
        const marca = await prisma.marca.findUnique({
            where: { id },
            select: {
                id: true,
                nombre: true,
                imagen: true,
                descripcion: true,
                createdAt: true,
                updatedAt: true,
                productos: true
            }
        });

        if (!marca) throw new HttpError(404, "Marca no encontrada");

        return marca;
    } catch (error) {
        if (error instanceof HttpError) throw error;
        throw new HttpError(500, "Error al obtener la marca");
    }
}

// Obtener una marca por nombre
async function obtenerPorNombre(nombre: string) {
    try {
        const marca = await prisma.marca.findFirst({
            where: {
                nombre: {
                    equals: nombre,
                    mode: 'insensitive'
                }
            },
            include: {
                productos: true
            }
        });

        if (!marca) throw new HttpError(404, "Marca no encontrada");

        return marca;
    } catch (error) {
        if (error instanceof HttpError) throw error;
        throw new HttpError(500, "Error al buscar la marca");
    }
}

// Obtener marcas que tengan productos asociados
async function obtenerConProductos() {
    try {
        const marcas = await prisma.marca.findMany({
            where: {
                productos: {
                    some: {}
                }
            },
            include: {
                productos: true
            },
            orderBy: {
                nombre: 'asc'
            }
        });

        return marcas;
    } catch (error) {
        if (error instanceof HttpError) throw error;
        throw new HttpError(500, "Error al obtener las marcas con productos");
    }
}

// Crear una marca
async function crear(datos: DatosMarca) {
    try {
        const marca = await prisma.marca.create({
            data: {
                nombre: datos.nombre,
                imagen: datos.imagen,
                descripcion: datos.descripcion
            }
        });

        return marca.id;
    } catch (error) {
        if (error instanceof HttpError) throw error;

        if (error instanceof Prisma.PrismaClientKnownRequestError) {
            if (error.code === 'P2002') {
                throw new HttpError(409, "La marca ya está registrada");
            }
        }

        throw new HttpError(500, "Error al registrar la marca");
    }
}

// Actualizar los datos de una marca
async function actualizar(id: number, datos: DatosActualizarMarca) {
    try {
        const marca = await prisma.marca.findUnique({
            where: { id }
        });

        if (!marca) throw new HttpError(404, "Marca no encontrada");

        const marcaActualizada = await prisma.marca.update({
            where: { id },
            data: {
                ...(datos.nombre !== undefined && {
                    nombre: datos.nombre
                }),
                ...(datos.imagen !== undefined && {
                    imagen: datos.imagen
                }),
                ...(datos.descripcion !== undefined && {
                    descripcion: datos.descripcion
                })
            }
        });

        return marcaActualizada;
    } catch (error) {
        if (error instanceof HttpError) throw error;

        if (error instanceof Prisma.PrismaClientKnownRequestError) {
            if (error.code === 'P2002') {
                throw new HttpError(409, "El nombre de la marca ya está registrado");
            }
        }

        throw new HttpError(500, "No se pudo actualizar la marca");
    }
}

// Eliminar una marca
async function eliminar(id: number) {
    try {
        const marca = await prisma.marca.findUnique({
            where: { id }
        });

        if (!marca) throw new HttpError(404, "Marca no encontrada");

        await prisma.marca.delete({
            where: { id }
        });

    } catch (error) {
        if (error instanceof HttpError) throw error;

        if (error instanceof Prisma.PrismaClientKnownRequestError) {
            if (error.code === 'P2003' || error.code === 'P2014') {
                throw new HttpError(
                    409,
                    "No se puede eliminar la marca porque tiene productos asociados"
                );
            }
        }

        throw new HttpError(500, "No se pudo eliminar la marca");
    }
}

export {
    listar,
    obtener,
    obtenerPorNombre,
    obtenerConProductos,
    crear,
    actualizar,
    eliminar
};
