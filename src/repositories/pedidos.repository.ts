
import { prisma } from '../config/prisma.js';
import { Prisma, EstadoPedido } from '../generated/prisma/client.js';
import { HttpError } from '../utils/http.js';

// Datos para crear un pedido.
interface DatosPedido {
    clienteId: number;
    empleadoId: number;
    companiaEnvioId: number;
    fechaPedido?: Date;
    fechaEnvio?: Date | null;
    estado?: EstadoPedido;
    costoEnvio?: number | string;
    fechaEntrega: Date;
    total: number | string;
    direccionEntrega: string;
    observaciones?: string | null;
}

// Datos para actualizar un pedido.
type DatosActualizarPedido = Partial<DatosPedido>;

// Listar todos los pedidos.
async function listar() {
    try {
        const pedidos = await prisma.pedido.findMany({
            orderBy: {
                fechaPedido: 'desc'
            }
        });

        return pedidos;

    } catch (error) {
        if (error instanceof HttpError) throw error;

        throw new HttpError(
            500,
            "Error al cargar los pedidos"
        );
    }
}

// Obtener un pedido por ID.
async function obtener(id: number) {
    try {
        const pedido = await prisma.pedido.findUnique({
            where: {
                id
            }
        });

        if (!pedido) {
            throw new HttpError(
                404,
                "Pedido no encontrado"
            );
        }

        return pedido;

    } catch (error) {
        if (error instanceof HttpError) throw error;

        throw new HttpError(
            500,
            "Error al obtener el pedido"
        );
    }
}

// Obtener un pedido con todas sus relaciones.
async function obtenerRelaciones(id: number) {
    try {
        const pedido = await prisma.pedido.findUnique({
            where: {
                id
            },
            include: {
                cliente: true,
                empleado: true,
                companiaEnvio: true,
                detalles: true,
                envios: true,
                movimientoSucursal: true
            }
        });

        if (!pedido) {
            throw new HttpError(
                404,
                "Pedido no encontrado con sus relaciones"
            );
        }

        return pedido;

    } catch (error) {
        if (error instanceof HttpError) throw error;

        throw new HttpError(
            500,
            "Error al obtener el pedido con sus relaciones"
        );
    }
}

// Listar pedidos con sus relaciones principales.
async function listarConRelaciones() {
    try {
        const pedidos = await prisma.pedido.findMany({
            include: {
                cliente: true,
                empleado: true,
                companiaEnvio: true,
                detalles: true,
                envios: true,
                movimientoSucursal: true
            },
            orderBy: {
                fechaPedido: 'desc'
            }
        });

        return pedidos;

    } catch (error) {
        if (error instanceof HttpError) throw error;

        throw new HttpError(
            500,
            "Error al cargar los pedidos con sus relaciones"
        );
    }
}

// Obtener pedidos por cliente.
async function obtenerPorCliente(clienteId: number) {
    try {
        const pedidos = await prisma.pedido.findMany({
            where: {
                clienteId
            },
            orderBy: {
                fechaPedido: 'desc'
            }
        });

        return pedidos;

    } catch (error) {
        if (error instanceof HttpError) throw error;

        throw new HttpError(
            500,
            "Error al obtener los pedidos del cliente"
        );
    }
}

// Obtener pedidos por empleado.
async function obtenerPorEmpleado(empleadoId: number) {
    try {
        const pedidos = await prisma.pedido.findMany({
            where: {
                empleadoId
            },
            orderBy: {
                fechaPedido: 'desc'
            }
        });

        return pedidos;

    } catch (error) {
        if (error instanceof HttpError) throw error;

        throw new HttpError(
            500,
            "Error al obtener los pedidos del empleado"
        );
    }
}

// Obtener pedidos por compañía de envío.
async function obtenerPorCompaniaEnvio(
    companiaEnvioId: number
) {
    try {
        const pedidos = await prisma.pedido.findMany({
            where: {
                companiaEnvioId
            },
            orderBy: {
                fechaPedido: 'desc'
            }
        });

        return pedidos;

    } catch (error) {
        if (error instanceof HttpError) throw error;

        throw new HttpError(
            500,
            "Error al obtener los pedidos por compañía de envío"
        );
    }
}

// Obtener pedidos por estado.
async function obtenerPorEstado(estado: EstadoPedido) {
    try {
        const pedidos = await prisma.pedido.findMany({
            where: {
                estado
            },
            orderBy: {
                fechaPedido: 'desc'
            }
        });

        return pedidos;

    } catch (error) {
        if (error instanceof HttpError) throw error;

        throw new HttpError(
            500,
            "Error al obtener los pedidos por estado"
        );
    }
}

// Obtener pedidos pendientes.
async function obtenerPendientes() {
    try {
        const pedidos = await prisma.pedido.findMany({
            where: {
                estado: 'pendiente'
            },
            orderBy: {
                fechaPedido: 'asc'
            }
        });

        return pedidos;

    } catch (error) {
        if (error instanceof HttpError) throw error;

        throw new HttpError(
            500,
            "Error al obtener los pedidos pendientes"
        );
    }
}

// Obtener pedidos enviados.
async function obtenerEnviados() {
    return obtenerPorEstado('enviado');
}

// Obtener pedidos entregados.
async function obtenerEntregados() {
    return obtenerPorEstado('entregado');
}

// Obtener pedidos cancelados.
async function obtenerCancelados() {
    return obtenerPorEstado('cancelado');
}

// Obtener pedidos reembolsados.
async function obtenerReembolsados() {
    return obtenerPorEstado('reembolsado');
}

// Obtener pedidos por rango de fechas.
async function obtenerPorFecha(
    fechaInicio: Date,
    fechaFin: Date
) {
    try {
        const pedidos = await prisma.pedido.findMany({
            where: {
                fechaPedido: {
                    gte: fechaInicio,
                    lte: fechaFin
                }
            },
            orderBy: {
                fechaPedido: 'desc'
            }
        });

        return pedidos;

    } catch (error) {
        if (error instanceof HttpError) throw error;

        throw new HttpError(
            500,
            "Error al obtener los pedidos por rango de fechas"
        );
    }
}

// Obtener pedidos por fecha de entrega.
async function obtenerPorFechaEntrega(
    fechaInicio: Date,
    fechaFin: Date
) {
    try {
        const pedidos = await prisma.pedido.findMany({
            where: {
                fechaEntrega: {
                    gte: fechaInicio,
                    lte: fechaFin
                }
            },
            orderBy: {
                fechaEntrega: 'asc'
            }
        });

        return pedidos;

    } catch (error) {
        if (error instanceof HttpError) throw error;

        throw new HttpError(
            500,
            "Error al obtener los pedidos por fecha de entrega"
        );
    }
}

// Obtener pedidos por dirección de entrega.
async function obtenerPorDireccion(direccion: string) {
    try {
        const pedidos = await prisma.pedido.findMany({
            where: {
                direccionEntrega: {
                    contains: direccion
                }
            },
            orderBy: {
                fechaPedido: 'desc'
            }
        });

        return pedidos;

    } catch (error) {
        if (error instanceof HttpError) throw error;

        throw new HttpError(
            500,
            "Error al obtener los pedidos por dirección"
        );
    }
}

// Crear un pedido.
async function crear(datos: DatosPedido) {
    try {
        const pedido = await prisma.pedido.create({
            data: {
                clienteId: datos.clienteId,
                empleadoId: datos.empleadoId,
                companiaEnvioId: datos.companiaEnvioId,
                ...(datos.fechaPedido && { fechaPedido: datos.fechaPedido}),
                fechaEnvio: datos.fechaEnvio ?? null,
                estado: datos.estado ?? 'pendiente',
                costoEnvio: datos.costoEnvio ?? 0,
                fechaEntrega: datos.fechaEntrega,
                total: datos.total,
                direccionEntrega: datos.direccionEntrega,
                observaciones: datos.observaciones ?? null
            }
        });

        return pedido.id;

    } catch (error) {
        if (error instanceof HttpError) throw error;

        if (error instanceof Prisma.PrismaClientKnownRequestError) {
            if (error.code === 'P2003') {
                throw new HttpError(
                    404,
                    "No existe el cliente, empleado o compañía de envío indicado"
                );
            }
        }

        throw new HttpError(
            500,
            "Error al registrar el pedido"
        );
    }
}

// Actualizar un pedido.
async function actualizar(
    id: number,
    datos: DatosActualizarPedido
) {
    try {
        const pedido = await prisma.pedido.findUnique({
            where: {
                id
            }
        });

        if (!pedido) {
            throw new HttpError(
                404,
                "Pedido no encontrado"
            );
        }

        const pedidoActualizado = await prisma.pedido.update({
            where: {
                id
            },
            data: {
                ...datos
            }
        });

        return pedidoActualizado;

    } catch (error) {
        if (error instanceof HttpError) throw error;

        if (error instanceof Prisma.PrismaClientKnownRequestError) {
            if (error.code === 'P2003') {
                throw new HttpError(
                    404,
                    "No existe el cliente, empleado o compañía de envío indicado"
                );
            }
        }

        throw new HttpError(
            500,
            "No se pudo actualizar el pedido"
        );
    }
}

// Actualizar el estado de un pedido.
async function actualizarEstado(
    id: number,
    estado: EstadoPedido
) {
    try {
        const pedido = await prisma.pedido.findUnique({
            where: {
                id
            }
        });

        if (!pedido) {
            throw new HttpError(
                404,
                "Pedido no encontrado"
            );
        }

        const pedidoActualizado = await prisma.pedido.update({
            where: {
                id
            },
            data: {
                estado
            }
        });

        return pedidoActualizado;

    } catch (error) {
        if (error instanceof HttpError) throw error;

        throw new HttpError(
            500,
            "No se pudo actualizar el estado del pedido"
        );
    }
}

// Eliminar un pedido físicamente.
async function eliminar(id: number) {
    try {
        const pedido = await prisma.pedido.findUnique({
            where: {
                id
            }
        });

        if (!pedido) {
            throw new HttpError(
                404,
                "Pedido no encontrado"
            );
        }

        await prisma.pedido.delete({
            where: {
                id
            }
        });

    } catch (error) {
        if (error instanceof HttpError) throw error;

        if (error instanceof Prisma.PrismaClientKnownRequestError) {
            if (error.code === 'P2003') {
                throw new HttpError(
                    409,
                    "No se puede eliminar el pedido porque tiene registros relacionados"
                );
            }
        }

        throw new HttpError(
            500,
            "No se pudo eliminar el pedido"
        );
    }
}

export {
    listar,
    obtener,
    obtenerRelaciones,
    listarConRelaciones,
    obtenerPorCliente,
    obtenerPorEmpleado,
    obtenerPorCompaniaEnvio,
    obtenerPorEstado,
    obtenerPendientes,
    obtenerEnviados,
    obtenerEntregados,
    obtenerCancelados,
    obtenerReembolsados,
    obtenerPorFecha,
    obtenerPorFechaEntrega,
    obtenerPorDireccion,
    crear,
    actualizar,
    actualizarEstado,
    eliminar
};
