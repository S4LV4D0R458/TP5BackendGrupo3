import { prisma } from '../config/prisma.js';
import { EstadoPedido, Prisma } from '../generated/prisma/client.js';
import { HttpError } from '../utils/http.js';

interface DatosInventario {
    sucursalId: number;
    fecha?: Date;
    estado: EstadoPedido;
    observacion?: string | null;
};

type DatosActualizarInventario = Partial<
    Pick<DatosInventario, 'fecha' | 'estado' | 'observacion'>
>;


// Lista todos los inventarios disponibles
async function listar() {
    try {
        const inventarios = await prisma.inventario.findMany({
            include: {
                sucursal: true
            }, orderBy: {
                fecha: 'desc'
            }
        });

        return inventarios;
    } catch (error) {
        if (error instanceof HttpError) throw error;
        throw new HttpError(500, "Error al listar los inventarios");
    }
}

// Lista un inventario por ID
async function obtener(id: number) {
    try {
        const inventario = await prisma.inventario.findUnique({
            where: { id },
            include: {
                sucursal: true
            }
        });

        if (!inventario) throw new HttpError(404, "Inventario no encontrado");

        return inventario;
    } catch (error) {
        if (error instanceof HttpError) throw error;
        throw new HttpError(500, "No se pudo obtener el inventario");
    }
}

// Obtener inventario por sucursal
async function obtenerPorSucursal(sucursalId: number) {
    try {
        const inventario = await prisma.inventario.findMany({
            where: { sucursalId },
            include: {
                sucursal: true
            }, orderBy:
            { fecha: 'desc' }
        })
    } catch (error) {
        if (error instanceof HttpError) throw error;
        throw new HttpError(500, "Error al obtener los inventarios de la sucursal");
    }
}

// Obtener Inventarios por Estado
async function obtenerPorEstado(estado: EstadoPedido) {
    try {
        return await prisma.inventario.findMany({
            where: { estado },
            include: {
                sucursal: true
            },
            orderBy: {
                fecha: 'desc'
            }
        });

    } catch (error) {
        if (error instanceof HttpError) throw error;
        throw new HttpError(500, "Error al obtener los inventarios por estado");
    }
}


// Obtener Inventarios por Sucursal y Estado
async function obtenerPorSucursalEstado(
    sucursalId: number,
    estado: EstadoPedido
) {
    try {
        return await prisma.inventario.findMany({
            where: {
                sucursalId,
                estado
            },
            include: {
                sucursal: true
            },
            orderBy: {
                fecha: 'desc'
            }
        });

    } catch (error) {
        if (error instanceof HttpError) throw error;
        throw new HttpError(500, "Error al buscar los inventarios");
    }
}


// Crear Inventario
async function crear(datos: DatosInventario) {
    try {
        const inventario = await prisma.inventario.create({
            data: {
                ...(datos.fecha !== undefined && { fecha: datos.fecha }),
                estado: datos.estado,
                observacion: datos.observacion ?? null,
                sucursal: {
                    connect: { id: datos.sucursalId }
                }
            }
        });

        return inventario.id;

    } catch (error) {
        if (error instanceof HttpError) throw error;

        if (error instanceof Prisma.PrismaClientKnownRequestError) {
            if (error.code === 'P2003') {
                throw new HttpError(409, "La sucursal no existe");
            }
        }

        throw new HttpError(500, "Error al crear el inventario");
    }
}


// Actualizar Inventario
async function actualizar(
    id: number,
    datos: DatosActualizarInventario
) {
    try {
        const inventario = await prisma.inventario.findUnique({
            where: { id }
        });

        if (!inventario) {
            throw new HttpError(404, "Inventario no encontrado");
        }

        return await prisma.inventario.update({
            where: { id },
            data: datos,
            include: {
                sucursal: true
            }
        });

    } catch (error) {
        if (error instanceof HttpError) throw error;
        throw new HttpError(500, "Error al actualizar el inventario");
    }
}


// Actualizar Estado del Inventario
async function actualizarEstado(
    id: number,
    estado: EstadoPedido
) {
    try {
        const resultado = await prisma.inventario.updateMany({
            where: { id },
            data: { estado }
        });

        if (resultado.count === 0) {
            throw new HttpError(404, "Inventario no encontrado");
        }

        return await prisma.inventario.findUnique({
            where: { id },
            include: {
                sucursal: true
            }
        });

    } catch (error) {
        if (error instanceof HttpError) throw error;
        throw new HttpError(500, "Error al actualizar el estado del inventario");
    }
}


// Eliminar Inventario
async function eliminar(id: number) {
    try {
        const resultado = await prisma.inventario.deleteMany({
            where: { id }
        });

        if (resultado.count === 0) {
            throw new HttpError(404, "Inventario no encontrado");
        }

        return {
            mensaje: "Inventario eliminado correctamente"
        };

    } catch (error) {
        if (error instanceof HttpError) throw error;
        throw new HttpError(500, "Error al eliminar el inventario");
    }
}


export {
    listar,
    obtener,
    obtenerPorSucursal,
    obtenerPorEstado,
    obtenerPorSucursalEstado,
    crear,
    actualizar,
    actualizarEstado,
    eliminar
};