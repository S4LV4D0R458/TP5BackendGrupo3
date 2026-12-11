import { prisma } from '../config/prisma.js';
import { Prisma } from '../generated/prisma/client.js';
import { HttpError } from '../utils/http.js';

interface DatosLote {
    productoId: number;
    numeroLote: string;
    fechaFabricado: Date;
    fechaVencimiento: Date;
    cantidad: number;
}

type DatosActualizarLote = Partial<DatosLote>;

// Listar lotes
async function listar() {
    try {
        const lotes = await prisma.lote.findMany({
            select: {
                id: true,
                productoId: true,
                numeroLote: true,
                fechaFabricado: true,
                fechaVencimiento: true,
                cantidad: true,
                producto: true
            },
            orderBy: {
                fechaVencimiento: 'desc'
            }
        });

        return lotes;
    } catch (error) {
        if (error instanceof HttpError) throw error;
        throw new HttpError(500, "Error al cargar los lotes");
    }
}

// Obtener lote por ID
async function obtener(id: number) {
    try {
        const lote = await prisma.lote.findUnique({
            where: {id},
            include: {
                producto: true
            }
        });

        if (!lote) throw new HttpError(404, "Lote no encontrado");

        return lote;
    } catch (error) {
        if (error instanceof HttpError) throw error;
        throw new HttpError(500,"Error al obtener el lote");
    }
}

// Obtener lote asociado a un producto
async function obtenerPorProducto(productoId: number) {
    try {
        const lotes = await prisma.lote.findMany({
            where: { productoId },
            include: {
                producto: true
            },
            orderBy: {
                fechaVencimiento: 'asc'
            }
        });

        return lotes;
    } catch (error) {
        if (error instanceof HttpError) throw error;
        throw new HttpError(500, "Error al obtener los lotes del producto");
    }
}

// Obtener un lote por producto y número de lote
async function obtenerPorNumero(productoId: number, numeroLote: string) {
    try {
        const lote = await prisma.lote.findUnique({
            where: {
                productoId_numeroLote: {
                    productoId,
                    numeroLote
                }
            },
            include: {
                producto: true
            }
        });

        if (!lote) throw new HttpError(404, "Lote no encontrado");

        return lote;
    } catch (error) {
        if (error instanceof HttpError) throw error;
        throw new HttpError(500, "Error al buscar el lote");
    }
}

// Obtener lotes próximos a vencer
async function obtenerProximosAVencer(dias: number) {
       try {
        const fechaActual = new Date();
        fechaActual.setHours(0, 0, 0, 0);

        const fechaLimite = new Date(fechaActual);
        fechaLimite.setDate(fechaLimite.getDate() + dias);

        const lotes = await prisma.lote.findMany({
            where: {
                fechaVencimiento: {
                    gte: fechaActual,
                    lte: fechaLimite
                }
            },
            include: {
                producto: true
            },
            orderBy: {
                fechaVencimiento: 'asc'
            }
        });

        return lotes;
    } catch (error) {
        if (error instanceof HttpError) throw error;
        throw new HttpError(500, "Error al obtener los lotes próximos a vencer");
    }
}

// Crear un lote asociado a un producto
async function crear(datos: DatosLote) {
    try {
        const lote = await prisma.lote.create({
            data: {
                numeroLote: datos.numeroLote,
                fechaFabricado: datos.fechaFabricado,
                fechaVencimiento: datos.fechaVencimiento,
                cantidad: datos.cantidad,
                producto: {
                    connect: {
                        id: datos.productoId
                    }
                }
            }
        });

        return lote.id;
    } catch (error) {
        if (error instanceof HttpError) throw error;

        if (error instanceof Prisma.PrismaClientKnownRequestError) {
            if (error.code === 'P2003') {
                throw new HttpError(409, "El producto indicado no existe");
            }

            if (error.code === 'P2002') {
                throw new HttpError(409, "Ya existe un lote con ese número para el producto indicado");
            }
        }

        throw new HttpError(500, "Error al registrar el lote");
    }
}

// Actualizar los datos de un lote
async function actualizar(id: number, datos: DatosActualizarLote) {
    try {
        const lote = await prisma.lote.findUnique({
            where: { id }
        });

        if (!lote) throw new HttpError(404, "Lote no encontrado");

        const {
            productoId,
            ...DatosLote
        } = datos;

        const loteActualizado = await prisma.lote.update({
            where: { id },
            data: {
                ...DatosLote,
                ...(productoId !== undefined && {
                    producto: {
                        connect: {
                            id: productoId
                        }
                    }
                })
            },
            include: {
                producto: true
            }
        });

        return loteActualizado;
    } catch (error) {
        if (error instanceof HttpError) throw error;

        if (error instanceof Prisma.PrismaClientKnownRequestError) {
            if (error.code === 'P2003') {
                throw new HttpError(409, "El producto indicado no existe");
            }

            if (error.code === 'P2002') {
                throw new HttpError(409, "Ya existe un lote con ese número para el producto indicado");
            }
        }

        throw new HttpError(500, "No se pudo actualizar el lote");
    }
}

// Eliminar un lote únicamente si está vencido
async function eliminar(id: number) {
    try {
        const lote = await prisma.lote.findUnique({
            where: { id }
        });

        if (!lote) {
            throw new HttpError(404, "Lote no encontrado");
        }

        const fechaActual = new Date();
        fechaActual.setHours(0, 0, 0, 0);

        const fechaVencimiento = new Date(lote.fechaVencimiento);
        fechaVencimiento.setHours(0, 0, 0, 0);

        // Verificar si el lote está vencido
        if (fechaVencimiento >= fechaActual) {
            throw new HttpError(
                400,
                "No se puede eliminar el lote porque el producto todavía no está vencido"
            );
        }

        await prisma.lote.delete({
            where: { id }
        });

        return {
            mensaje: "Lote vencido eliminado correctamente"
        };

    } catch (error) {
        if (error instanceof HttpError) throw error;

        throw new HttpError(500, "No se pudo eliminar el lote");
    }
}


// Listar lotes de productos vencidos
async function listarVencidos() {
    try {
        const fechaActual = new Date();
        fechaActual.setHours(0, 0, 0, 0);

        const lotes = await prisma.lote.findMany({
            where: {
                fechaVencimiento: {
                    lt: fechaActual
                }
            },
            include: {
                producto: true
            },
            orderBy: {
                fechaVencimiento: 'asc'
            }
        });

        return lotes;

    } catch (error) {
        if (error instanceof HttpError) throw error;

        throw new HttpError(
            500,
            "Error al obtener los lotes vencidos"
        );
    }
}

export {
    listar,
    listarVencidos,
    obtener,
    obtenerPorProducto,
    obtenerPorNumero,
    obtenerProximosAVencer,
    crear,
    actualizar,
    eliminar
};