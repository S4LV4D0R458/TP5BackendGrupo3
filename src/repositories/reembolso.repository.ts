
import { prisma } from '../config/prisma.js';
import { Prisma } from '../generated/prisma/client.js';
import { HttpError } from '../utils/http.js';
import {EstadoPedido } from '../generated/prisma/client.js';

// Datos para crear un reembolso
interface DatosReembolso {
    ventaId: number;
    clienteId: number;
    motivo: string;
    estado?: EstadoPedido;
}


// Datos permitidos para actualizar
type DatosActualizarReembolso = Partial<
    Pick<DatosReembolso, 'motivo' | 'estado'>
>;


// Listar todos los reembolsos
async function listar() {
    try {
        return await prisma.reembolso.findMany({
            include: {
                ventas: true,
                clientes: true
            },
            orderBy: {
                fecha: 'desc'
            }
        });

    } catch (error) {
        if (error instanceof HttpError) throw error;
        throw new HttpError(500, "Error al listar los reembolsos");
    }
}


// Obtener Reembolso por ID
async function obtener(id: number) {
    try {
        const reembolso = await prisma.reembolso.findUnique({
            where: { id },
            include: {
                ventas: true,
                clientes: true
            }
        });

        if (!reembolso) {
            throw new HttpError(404, "Reembolso no encontrado");
        }

        return reembolso;

    } catch (error) {
        if (error instanceof HttpError) throw error;
        throw new HttpError(500, "Error al obtener el reembolso");
    }
}


// Obtener Reembolsos por Venta
async function obtenerPorVenta(ventaId: number) {
    try {
        return await prisma.reembolso.findMany({
            where: { ventaId },
            include: {
                ventas: true,
                clientes: true
            },
            orderBy: {
                fecha: 'desc'
            }
        });

    } catch (error) {
        if (error instanceof HttpError) throw error;
        throw new HttpError(500, "Error al obtener los reembolsos de la venta");
    }
}


// Obtener Reembolsos por Cliente
async function obtenerPorCliente(clienteId: number) {
    try {
        return await prisma.reembolso.findMany({
            where: { clienteId },
            include: {
                ventas: true,
                clientes: true
            },
            orderBy: {
                fecha: 'desc'
            }
        });

    } catch (error) {
        if (error instanceof HttpError) throw error;
        throw new HttpError(500, "Error al obtener los reembolsos del cliente");
    }
}


// Obtener Reembolso por Venta y Cliente
async function obtenerPorVentaCliente(
    ventaId: number,
    clienteId: number
) {
    try {
        const reembolso = await prisma.reembolso.findFirst({
            where: {
                ventaId,
                clienteId
            },
            include: {
                ventas: true,
                clientes: true
            },
            orderBy: {
                fecha: 'desc'
            }
        });

        if (!reembolso) {
            throw new HttpError(404, "Reembolso no encontrado");
        }

        return reembolso;

    } catch (error) {
        if (error instanceof HttpError) throw error;
        throw new HttpError(500, "Error al buscar el reembolso");
    }
}


// Crear Reembolso
async function crear(datos: DatosReembolso) {
    try {

        if (!datos.motivo.trim() || datos.motivo.length > 200) {
            throw new HttpError(
                400,
                "El motivo debe contener entre 1 y 200 caracteres"
            );
        }

        const reembolso = await prisma.reembolso.create({
            data: {
                motivo: datos.motivo.trim(),
                ...(datos.estado && {
                    estado: datos.estado
                }),
                ventas: {
                    connect: { id: datos.ventaId }
                },
                clientes: {
                    connect: { id: datos.clienteId }
                }
            }
        });

        return reembolso.id;

    } catch (error) {
        if (error instanceof HttpError) throw error;

        if (error instanceof Prisma.PrismaClientKnownRequestError) {
            if (error.code === 'P2003') {
                throw new HttpError(
                    409,
                    "La venta o el cliente no existen"
                );
            }
        }

        throw new HttpError(500, "Error al crear el reembolso");
    }
}


// Actualizar Reembolso
async function actualizar(
    id: number,
    datos: DatosActualizarReembolso
) {
    try {

        const reembolso = await prisma.reembolso.findUnique({
            where: { id }
        });

        if (!reembolso) {
            throw new HttpError(404, "Reembolso no encontrado");
        }

        if (datos.motivo !== undefined) {
            if (
                !datos.motivo.trim() ||
                datos.motivo.length > 200
            ) {
                throw new HttpError(
                    400,
                    "El motivo debe contener entre 1 y 200 caracteres"
                );
            }
        }

        return await prisma.reembolso.update({
            where: { id },
            data: {
                ...datos,
                ...(datos.motivo !== undefined && {
                    motivo: datos.motivo.trim()
                })
            },
            include: {
                ventas: true,
                clientes: true
            }
        });

    } catch (error) {
        if (error instanceof HttpError) throw error;
        throw new HttpError(500, "Error al actualizar el reembolso");
    }
}


// Cambiar Estado del Reembolso
async function cambiarEstado(
    id: number,
    estado: EstadoPedido
) {
    try {
        const resultado = await prisma.reembolso.updateMany({
            where: { id },
            data: { estado }
        });

        if (resultado.count === 0) {
            throw new HttpError(404, "Reembolso no encontrado");
        }

        return await prisma.reembolso.findUnique({
            where: { id },
            include: {
                ventas: true,
                clientes: true
            }
        });

    } catch (error) {
        if (error instanceof HttpError) throw error;
        throw new HttpError(
            500,
            "Error al cambiar el estado del reembolso"
        );
    }
}


// Eliminar Reembolso
async function eliminar(id: number) {
    try {

        const resultado = await prisma.reembolso.deleteMany({
            where: { id }
        });

        if (resultado.count === 0) {
            throw new HttpError(404, "Reembolso no encontrado");
        }

        return {
            mensaje: "Reembolso eliminado correctamente"
        };

    } catch (error) {
        if (error instanceof HttpError) throw error;
        throw new HttpError(500, "Error al eliminar el reembolso");
    }
}


export {
    listar,
    obtener,
    obtenerPorVenta,
    obtenerPorCliente,
    obtenerPorVentaCliente,
    crear,
    actualizar,
    cambiarEstado,
    eliminar
};
