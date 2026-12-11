
import { prisma } from '../config/prisma.js';
import {
    Prisma,
    tipoMovimiento,
    EstadoSucursal
} from '../generated/prisma/client.js';
import { HttpError } from '../utils/http.js';

// Datos para crear un movimiento
interface DatosMovimientoSucursal {
    productoId: number;
    sucursalId: number;
    pedidoId?: number | null;
    tipo?: tipoMovimiento;
    cantidad?: number;
    motivo?: string | null;
    total: number;
    estado?: EstadoSucursal;
}

// Datos para actualizar un movimiento
type DatosActualizarMovimiento = Partial<DatosMovimientoSucursal>;

// Listar todos los movimientos
async function listar() {
    try {
        const movimientos = await prisma.movimientoSucursal.findMany({
            include: {
                producto: true,
                sucursal: true,
                pedido: true
            },
            orderBy: {
                createdAt: 'desc'
            }
        });

        return movimientos;

    } catch (error) {
        if (error instanceof HttpError) throw error;

        throw new HttpError(
            500,
            "Error al cargar los movimientos de sucursales"
        );
    }
}

// Obtener un movimiento por ID
async function obtener(id: number) {
    try {
        const movimiento = await prisma.movimientoSucursal.findUnique({
            where: { id },
            include: {
                producto: true,
                sucursal: true,
                pedido: true
            }
        });

        if (!movimiento) {
            throw new HttpError(404, "Movimiento no encontrado");
        }

        return movimiento;

    } catch (error) {
        if (error instanceof HttpError) throw error;

        throw new HttpError(
            500,
            "Error al obtener el movimiento"
        );
    }
}

// Obtener movimientos por producto
async function obtenerPorProducto(productoId: number) {
    try {
        const movimientos = await prisma.movimientoSucursal.findMany({
            where: { productoId },
            include: {
                sucursal: true,
                pedido: true
            },
            orderBy: {
                createdAt: 'desc'
            }
        });

        return movimientos;

    } catch (error) {
        if (error instanceof HttpError) throw error;

        throw new HttpError(
            500,
            "Error al obtener los movimientos del producto"
        );
    }
}

// Obtener movimientos por sucursal
async function obtenerPorSucursal(sucursalId: number) {
    try {
        const movimientos = await prisma.movimientoSucursal.findMany({
            where: { sucursalId },
            include: {
                producto: true,
                pedido: true
            },
            orderBy: {
                createdAt: 'desc'
            }
        });

        return movimientos;

    } catch (error) {
        if (error instanceof HttpError) throw error;

        throw new HttpError(
            500,
            "Error al obtener los movimientos de la sucursal"
        );
    }
}

// Obtener movimientos asociados a un pedido
async function obtenerPorPedido(pedidoId: number) {
    try {
        const movimientos = await prisma.movimientoSucursal.findMany({
            where: { pedidoId },
            include: {
                producto: true,
                sucursal: true
            },
            orderBy: {
                createdAt: 'asc'
            }
        });

        return movimientos;

    } catch (error) {
        if (error instanceof HttpError) throw error;

        throw new HttpError(
            500,
            "Error al obtener los movimientos del pedido"
        );
    }
}

// Obtener movimientos por tipo
async function obtenerPorTipo(tipo: tipoMovimiento) {
    try {
        const movimientos = await prisma.movimientoSucursal.findMany({
            where: { tipo },
            include: {
                producto: true,
                sucursal: true,
                pedido: true
            },
            orderBy: {
                createdAt: 'desc'
            }
        });

        return movimientos;

    } catch (error) {
        if (error instanceof HttpError) throw error;

        throw new HttpError(
            500,
            "Error al filtrar los movimientos por tipo"
        );
    }
}

// Obtener movimientos por estado
async function obtenerPorEstado(estado: EstadoSucursal) {
    try {
        const movimientos = await prisma.movimientoSucursal.findMany({
            where: { estado },
            include: {
                producto: true,
                sucursal: true,
                pedido: true
            },
            orderBy: {
                createdAt: 'desc'
            }
        });

        return movimientos;

    } catch (error) {
        if (error instanceof HttpError) throw error;

        throw new HttpError(
            500,
            "Error al filtrar los movimientos por estado"
        );
    }
}

// Crear un movimiento
async function crear(datos: DatosMovimientoSucursal) {
    try {
        const movimiento = await prisma.movimientoSucursal.create({
            data: {
                producto: {
                    connect: {
                        id: datos.productoId
                    }
                },

                sucursal: {
                    connect: {
                        id: datos.sucursalId
                    }
                },

                ...(datos.pedidoId !== undefined && datos.pedidoId !== null && {
                    pedido: {
                        connect: {
                            id: datos.pedidoId
                        }
                    }
                }),

                tipo: datos.tipo ?? 'ENTRADA',
                cantidad: datos.cantidad ?? 0,
                motivo: datos.motivo ?? null,
                total: datos.total,
                estado: datos.estado ?? 'EN_DESPACHO'
            }
        });

        return movimiento.id;

    } catch (error) {
        if (error instanceof HttpError) throw error;

        if (error instanceof Prisma.PrismaClientKnownRequestError) {
            if (error.code === 'P2003') {
                throw new HttpError(
                    409,
                    "El producto, sucursal o pedido indicado no existe"
                );
            }
        }

        throw new HttpError(
            500,
            "Error al registrar el movimiento de sucursal"
        );
    }
}

// Actualizar un movimiento
async function actualizar(
    id: number,
    datos: DatosActualizarMovimiento
) {
    try {
        const movimiento = await prisma.movimientoSucursal.findUnique({
            where: { id }
        });

        if (!movimiento) {
            throw new HttpError(404, "Movimiento no encontrado");
        }

        const {
            productoId,
            sucursalId,
            pedidoId,
            ...datosMovimiento
        } = datos;

        const movimientoActualizado = await prisma.movimientoSucursal.update({
            where: { id },

            data: {
                ...datosMovimiento,

                ...(productoId !== undefined && {
                    producto: {
                        connect: { id: productoId }
                    }
                }),

                ...(sucursalId !== undefined && {
                    sucursal: {
                        connect: { id: sucursalId }
                    }
                }),

                ...(pedidoId !== undefined && {
                    pedido: pedidoId === null
                        ? { disconnect: true }
                        : { connect: { id: pedidoId } }
                })
            }
        });

        return movimientoActualizado;

    } catch (error) {
        if (error instanceof HttpError) throw error;

        if (error instanceof Prisma.PrismaClientKnownRequestError) {
            if (error.code === 'P2003') {
                throw new HttpError(
                    409,
                    "El producto, sucursal o pedido indicado no existe"
                );
            }
        }

        throw new HttpError(
            500,
            "No se pudo actualizar el movimiento"
        );
    }
}

// Eliminar un movimiento (eliminación física)
async function eliminar(id: number) {
    try {
        const movimiento = await prisma.movimientoSucursal.findUnique({
            where: { id }
        });

        if (!movimiento) {
            throw new HttpError(404, "Movimiento no encontrado");
        }

        await prisma.movimientoSucursal.delete({
            where: { id }
        });

    } catch (error) {
        if (error instanceof HttpError) throw error;

        throw new HttpError(
            500,
            "No se pudo eliminar el movimiento"
        );
    }
}

export {
    listar,
    obtener,
    obtenerPorProducto,
    obtenerPorSucursal,
    obtenerPorPedido,
    obtenerPorTipo,
    obtenerPorEstado,
    crear,
    actualizar,
    eliminar
};
