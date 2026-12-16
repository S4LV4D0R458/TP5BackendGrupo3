
import { prisma } from '../config/prisma.js';
import { Prisma } from '../generated/prisma/client.js';
import { HttpError } from '../utils/http.js';

// Datos para crear una unidad de medida
interface DatosUnidadMedida {
    nombre: string;
    abreviatura: string;
    descripcion?: string | null;
    activo?: boolean;
}

// Datos permitidos para actualizar
type DatosActualizarUnidadMedida = Partial<
    Pick<
        DatosUnidadMedida,
        'nombre' | 'abreviatura' | 'descripcion' | 'activo'
    >
>;


// Listar todas las unidades de medida
async function listar() {
    try {
        return await prisma.unidadMedida.findMany({
            include: {
                productos: true
            },
            orderBy: {
                nombre: 'asc'
            }
        });

    } catch (error) {
        if (error instanceof HttpError) throw error;

        throw new HttpError(
            500,
            "Error al listar las unidades de medida"
        );
    }
}


// Obtener unidad de medida por ID
async function obtener(id: number) {
    try {
        const unidad = await prisma.unidadMedida.findUnique({
            where: { id },
            include: {
                productos: true
            }
        });

        if (!unidad) {
            throw new HttpError(
                404,
                "Unidad de medida no encontrada"
            );
        }

        return unidad;

    } catch (error) {
        if (error instanceof HttpError) throw error;

        throw new HttpError(
            500,
            "Error al obtener la unidad de medida"
        );
    }
}


// Obtener unidad de medida por nombre
async function obtenerPorNombre(nombre: string) {
    try {
        const unidad = await prisma.unidadMedida.findUnique({
            where: {
                nombre: nombre.trim()
            },
            include: {
                productos: true
            }
        });

        if (!unidad) {
            throw new HttpError(
                404,
                "Unidad de medida no encontrada"
            );
        }

        return unidad;

    } catch (error) {
        if (error instanceof HttpError) throw error;

        throw new HttpError(
            500,
            "Error al buscar la unidad de medida"
        );
    }
}


// Obtener unidad de medida por abreviatura
async function obtenerPorAbreviatura(abreviatura: string) {
    try {
        const unidad = await prisma.unidadMedida.findUnique({
            where: {
                abreviatura: abreviatura.trim().toUpperCase()
            },
            include: {
                productos: true
            }
        });

        if (!unidad) {
            throw new HttpError(
                404,
                "Unidad de medida no encontrada"
            );
        }

        return unidad;

    } catch (error) {
        if (error instanceof HttpError) throw error;

        throw new HttpError(
            500,
            "Error al buscar la unidad de medida"
        );
    }
}


// Crear unidad de medida
async function crear(datos: DatosUnidadMedida) {
    try {
        const nombre = datos.nombre.trim();
        const abreviatura = datos.abreviatura.trim().toUpperCase();

        if (!nombre || nombre.length > 100) {
            throw new HttpError(
                400,
                "El nombre debe contener entre 1 y 100 caracteres"
            );
        }

        if (!abreviatura || abreviatura.length > 20) {
            throw new HttpError(
                400,
                "La abreviatura debe contener entre 1 y 20 caracteres"
            );
        }

        if (typeof datos.descripcion === 'string' && datos.descripcion.length > 250) {
            throw new HttpError(
                400,
                "La descripción no puede superar los 250 caracteres"
            );
        }

        const unidad = await prisma.unidadMedida.create({
            data: {
                nombre,
                abreviatura,
                ...(datos.descripcion !== undefined && {
                    descripcion: datos.descripcion === null
                        ? null
                        : datos.descripcion.trim() || null
                }),
                ...(datos.activo !== undefined && {
                    activo: datos.activo
                })
            }
        });

        return unidad.id;

    } catch (error) {
        if (error instanceof HttpError) throw error;

        if (error instanceof Prisma.PrismaClientKnownRequestError) {
            if (error.code === 'P2002') {
                throw new HttpError(
                    409,
                    "El nombre o la abreviatura ya están registrados"
                );
            }
        }

        throw new HttpError(
            500,
            "Error al crear la unidad de medida"
        );
    }
}


// Actualizar unidad de medida
async function actualizar(
    id: number,
    datos: DatosActualizarUnidadMedida
) {
    try {
        const unidad = await prisma.unidadMedida.findUnique({
            where: { id }
        });

        if (!unidad) {
            throw new HttpError(
                404,
                "Unidad de medida no encontrada"
            );
        }

        const data: Prisma.UnidadMedidaUpdateInput = {};

        if (datos.nombre !== undefined) {
            const nombre = datos.nombre.trim();

            if (!nombre || nombre.length > 100) {
                throw new HttpError(
                    400,
                    "Nombre inválido"
                );
            }

            data.nombre = nombre;
        }

        if (datos.abreviatura !== undefined) {
            const abreviatura = datos.abreviatura
                .trim()
                .toUpperCase();

            if (!abreviatura || abreviatura.length > 20) {
                throw new HttpError(
                    400,
                    "Abreviatura inválida"
                );
            }

            data.abreviatura = abreviatura;
        }

        if (datos.descripcion !== undefined) {
            if (typeof datos.descripcion === 'string' && datos.descripcion.length > 250) {
                throw new HttpError(
                    400,
                    "Descripción demasiado extensa"
                );
            }

            data.descripcion = datos.descripcion === null
                ? null
                : datos.descripcion.trim() || null;
        }

        if (datos.activo !== undefined) {
            data.activo = datos.activo;
        }

        return await prisma.unidadMedida.update({
            where: { id },
            data,
            include: {
                productos: true
            }
        });

    } catch (error) {
        if (error instanceof HttpError) throw error;

        if (error instanceof Prisma.PrismaClientKnownRequestError) {
            if (error.code === 'P2002') {
                throw new HttpError(
                    409,
                    "El nombre o la abreviatura ya están registrados"
                );
            }
        }

        throw new HttpError(
            500,
            "Error al actualizar la unidad de medida"
        );
    }
}


// Cambiar estado de la unidad de medida
async function cambiarEstado(
    id: number,
    activo: boolean
) {
    try {
        return await prisma.unidadMedida.update({
            where: { id },
            data: { activo }
        });

    } catch (error) {
        if (error instanceof HttpError) throw error;

        if (
            error instanceof Prisma.PrismaClientKnownRequestError &&
            error.code === 'P2025'
        ) {
            throw new HttpError(
                404,
                "Unidad de medida no encontrada"
            );
        }

        throw new HttpError(
            500,
            "Error al cambiar el estado de la unidad de medida"
        );
    }
}


// Eliminar unidad de medida
async function eliminar(id: number) {
    try {
        await prisma.unidadMedida.delete({
            where: { id }
        });

        return {
            mensaje: "Unidad de medida eliminada correctamente"
        };

    } catch (error) {
        if (error instanceof HttpError) throw error;

        if (error instanceof Prisma.PrismaClientKnownRequestError) {
            if (error.code === 'P2025') {
                throw new HttpError(
                    404,
                    "Unidad de medida no encontrada"
                );
            }

            if (error.code === 'P2003') {
                throw new HttpError(
                    409,
                    "No se puede eliminar: existen productos asociados"
                );
            }
        }

        throw new HttpError(
            500,
            "Error al eliminar la unidad de medida"
        );
    }
}


export {
    listar,
    obtener,
    obtenerPorNombre,
    obtenerPorAbreviatura,
    crear,
    actualizar,
    cambiarEstado,
    eliminar
};
