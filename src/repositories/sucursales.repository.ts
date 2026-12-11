
import { prisma } from '../config/prisma.js';
import {
    Prisma
} from '../generated/prisma/client.js';
import { HttpError } from '../utils/http.js';

// Datos para crear una sucursal
interface DatosSucursal {
    nombre: string;
    direccion: string;
    ciudad: string;
    telefono: string;
    provincia: string;
    pais: string;
    email: string;
    codigoPostal: string;
    responsable: string;
    activo?: boolean;
}

// Datos para actualizar una sucursal
type DatosActualizarSucursal = Partial<DatosSucursal>;

// Listar todas las sucursales activas (no eliminadas)
async function listar() {
    try {
        const sucursales = await prisma.sucursales.findMany({
            where: {
                deletedAt: null
            },
            orderBy: {
                createdAt: 'desc'
            }
        });

        return sucursales;

    } catch (error) {
        if (error instanceof HttpError) throw error;

        throw new HttpError(
            500,
            "Error al cargar las sucursales"
        );
    }
}

// Obtener una sucursal por ID
async function obtener(id: number) {
    try {
        const sucursal = await prisma.sucursales.findFirst({
            where: {
                id,
                deletedAt: null
            },
            include: {
                movimientoSucursal: true,
                inventarios: true,
                stocks: true
            }
        });

        if (!sucursal) {
            throw new HttpError(404, "Sucursal no encontrada");
        }

        return sucursal;

    } catch (error) {
        if (error instanceof HttpError) throw error;

        throw new HttpError(
            500,
            "Error al obtener la sucursal"
        );
    }
}

// Obtener sucursales por ciudad
async function obtenerPorCiudad(ciudad: string) {
    try {
        const sucursales = await prisma.sucursales.findMany({
            where: {
                ciudad: {
                    contains: ciudad,
                    mode: 'insensitive'
                },
                deletedAt: null
            },
            orderBy: {
                nombre: 'asc'
            }
        });

        return sucursales;

    } catch (error) {
        if (error instanceof HttpError) throw error;

        throw new HttpError(
            500,
            "Error al obtener las sucursales por ciudad"
        );
    }
}

// Obtener sucursales por provincia
async function obtenerPorProvincia(provincia: string) {
    try {
        const sucursales = await prisma.sucursales.findMany({
            where: {
                provincia: {
                    contains: provincia,
                    mode: 'insensitive'
                },
                deletedAt: null
            },
            orderBy: {
                nombre: 'asc'
            }
        });

        return sucursales;

    } catch (error) {
        if (error instanceof HttpError) throw error;

        throw new HttpError(
            500,
            "Error al obtener las sucursales por provincia"
        );
    }
}

// Obtener sucursales por país
async function obtenerPorPais(pais: string) {
    try {
        const sucursales = await prisma.sucursales.findMany({
            where: {
                pais: {
                    contains: pais,
                    mode: 'insensitive'
                },
                deletedAt: null
            },
            orderBy: {
                nombre: 'asc'
            }
        });

        return sucursales;

    } catch (error) {
        if (error instanceof HttpError) throw error;

        throw new HttpError(
            500,
            "Error al obtener las sucursales por país"
        );
    }
}

// Obtener una sucursal por email
async function obtenerPorEmail(email: string) {
    try {
        const sucursal = await prisma.sucursales.findFirst({
            where: {
                email: {
                    equals: email,
                    mode: 'insensitive'
                },
                deletedAt: null
            }
        });

        if (!sucursal) {
            throw new HttpError(404, "Sucursal no encontrada");
        }

        return sucursal;

    } catch (error) {
        if (error instanceof HttpError) throw error;

        throw new HttpError(
            500,
            "Error al obtener la sucursal por email"
        );
    }
}

// Obtener sucursales por estado (activo/inactivo)
async function obtenerPorEstado(activo: boolean) {
    try {
        const sucursales = await prisma.sucursales.findMany({
            where: {
                activo,
                deletedAt: null
            },
            orderBy: {
                nombre: 'asc'
            }
        });

        return sucursales;

    } catch (error) {
        if (error instanceof HttpError) throw error;

        throw new HttpError(
            500,
            "Error al filtrar las sucursales por estado"
        );
    }
}

// Obtener sucursales eliminadas lógicamente
async function obtenerEliminadas() {
    try {
        const sucursales = await prisma.sucursales.findMany({
            where: {
                deletedAt: {
                    not: null
                }
            },
            orderBy: {
                deletedAt: 'desc'
            }
        });

        return sucursales;

    } catch (error) {
        if (error instanceof HttpError) throw error;

        throw new HttpError(
            500,
            "Error al obtener las sucursales eliminadas"
        );
    }
}

// Crear una sucursal
async function crear(datos: DatosSucursal) {
    try {
        const sucursal = await prisma.sucursales.create({
            data: {
                nombre: datos.nombre,
                direccion: datos.direccion,
                ciudad: datos.ciudad,
                telefono: datos.telefono,
                provincia: datos.provincia,
                pais: datos.pais,
                email: datos.email,
                codigoPostal: datos.codigoPostal,
                responsable: datos.responsable,
                activo: datos.activo ?? true
            }
        });

        return sucursal.id;

    } catch (error) {
        if (error instanceof HttpError) throw error;

        if (error instanceof Prisma.PrismaClientKnownRequestError) {
            if (error.code === 'P2002') {
                throw new HttpError(
                    409,
                    "Ya existe una sucursal con los datos únicos indicados"
                );
            }
        }

        throw new HttpError(
            500,
            "Error al registrar la sucursal"
        );
    }
}

// Actualizar una sucursal
async function actualizar(
    id: number,
    datos: DatosActualizarSucursal
) {
    try {
        const sucursal = await prisma.sucursales.findFirst({
            where: {
                id,
                deletedAt: null
            }
        });

        if (!sucursal) {
            throw new HttpError(404, "Sucursal no encontrada");
        }

        const sucursalActualizada = await prisma.sucursales.update({
            where: { id },
            data: {
                ...datos
            }
        });

        return sucursalActualizada;

    } catch (error) {
        if (error instanceof HttpError) throw error;

        if (error instanceof Prisma.PrismaClientKnownRequestError) {
            if (error.code === 'P2002') {
                throw new HttpError(
                    409,
                    "Ya existe una sucursal con los datos únicos indicados"
                );
            }
        }

        throw new HttpError(
            500,
            "No se pudo actualizar la sucursal"
        );
    }
}

// Eliminar una sucursal (Soft Delete)
async function eliminar(id: number) {
    try {
        const sucursal = await prisma.sucursales.findFirst({
            where: {
                id,
                deletedAt: null
            }
        });

        if (!sucursal) {
            throw new HttpError(404, "Sucursal no encontrada");
        }

        await prisma.sucursales.update({
            where: { id },
            data: {
                deletedAt: new Date(),
                activo: false
            }
        });

    } catch (error) {
        if (error instanceof HttpError) throw error;

        throw new HttpError(
            500,
            "No se pudo eliminar la sucursal"
        );
    }
}

// Restaurar una sucursal eliminada
async function restaurar(id: number) {
    try {
        const sucursal = await prisma.sucursales.findFirst({
            where: {
                id,
                deletedAt: {
                    not: null
                }
            }
        });

        if (!sucursal) {
            throw new HttpError(
                404,
                "Sucursal eliminada no encontrada"
            );
        }

        const sucursalRestaurada = await prisma.sucursales.update({
            where: { id },
            data: {
                deletedAt: null,
                activo: true
            }
        });

        return sucursalRestaurada;

    } catch (error) {
        if (error instanceof HttpError) throw error;

        throw new HttpError(
            500,
            "No se pudo restaurar la sucursal"
        );
    }
}

export {
    listar,
    obtener,
    obtenerPorCiudad,
    obtenerPorProvincia,
    obtenerPorPais,
    obtenerPorEmail,
    obtenerPorEstado,
    obtenerEliminadas,
    crear,
    actualizar,
    eliminar,
    restaurar
};
