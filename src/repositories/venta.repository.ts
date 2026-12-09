import { connect } from 'http2';
import { prisma } from '../config/prisma.js';
import { Prisma, EstadoVenta } from '../generated/prisma/client.js';
import { HttpError } from '../utils/http.js';

interface DatosVenta {
    numVenta: string;
    clienteId: number;
    empleadoId: number;
    fecha?: Date;
    subtotal: Prisma.Decimal | number;
    descuento?: Prisma.Decimal | number;
    impuestos?: Prisma.Decimal | number;
    total: Prisma.Decimal | number;
    estado?: EstadoVenta;
    tipoComprobante?: string;
}

type DatosActualizarVenta = Partial<DatosVenta>;

// Listado de ventas
async function listar() {
    try {
        const ventas = await prisma.venta.findMany({
            select: {
                id: true,
                numVenta: true,
                clienteId: true,
                empleadoId: true,
                fecha: true,
                subtotal: true,
                descuento: true,
                impuestos: true,
                total: true,
                estado: true,
                tipoComprobante: true,
                cliente: true,
                empleado: true,
                factura: true,
                reembolsos: true
            },
            orderBy: {
                fecha: 'desc'
            }
        });

        return ventas;
    } catch (error) {
        if (error instanceof HttpError) throw error;
        throw new HttpError(500, "Error al cargar las ventas");
    }
}

// Obtener una venta por ID
async function obtener(id: number) {
    try {
        const venta = await prisma.venta.findUnique({
            where: { id },
            select: {
                id: true,
                numVenta: true,
                clienteId: true,
                empleadoId: true,
                fecha: true,
                subtotal: true,
                descuento: true,
                impuestos: true,
                total: true,
                estado: true,
                tipoComprobante: true,
                cliente: true,
                empleado: true,
                factura: true,
                reembolsos: true
            }
        });

        if (!venta) throw new HttpError(404, "Venta no encontrada");
        return venta;
    } catch(error) {
        if (error instanceof HttpError) throw error;
        throw new HttpError(500, "Error al obtener la venta");
    }
}

// Obtener una venta por su número
async function obtenerPorNumero(numVenta: string) {
    try {
        const venta = await prisma.venta.findFirst({
            where:  { numVenta }
        });

        if (!venta) throw new HttpError(404, "Venta no encontrada");
        return venta;

    } catch (error) {
        if (error instanceof HttpError) throw error;
        throw new HttpError(500, "Error al buscar la venta");
    }
} 

// Obtener ventas asociadas a un cliente
async function obtenerPorCliente(clienteId: number) {
    try {
        const ventas = await prisma.venta.findMany({
            where: {clienteId},
            include: {
                empleado: true,
                factura: true,
                reembolsos: true
            }, 
            orderBy: {
                fecha: 'desc'
            }
        });

        return ventas;
    } catch (error) {
        if (error instanceof HttpError) throw error;
        throw new HttpError(500, "Error al obtener las ventas del cliente");
    }
}

// Obtener ventas hechas por el empleado
async function obtenerPorEmpleado(empleadoId: number) {
    try {
        const ventas = await prisma.venta.findMany({
            where: {empleadoId},
            include: {
                cliente: true,
                factura: true,
                reembolsos: true
            },
            orderBy: {
                fecha: 'desc'
            }
        });

        return ventas;
    } catch (error) {
        if (error instanceof HttpError) throw error;
        throw new HttpError(500,"Error al obtener las ventas del empleado");
    }
}

// Obtener ventas por estado
async function obtenerPorEstado(estado: EstadoVenta) {
    try {
        const ventas = await prisma.venta.findMany({
            where: {estado},
            include: {
                cliente: true,
                empleado: true,
                factura: true,
                reembolsos: true
            },
            orderBy: {
                fecha: 'desc'
            }
        });

        return ventas;
    } catch (error) {
        if (error instanceof HttpError) throw error;
        throw new HttpError(500, "Error al filtrar las ventas por estado");
    }
}

// Crear una venta con el cliente y empleado asociados
async function crear(datos: DatosVenta) {
    try {
        const venta = await prisma.venta.create({
          data: {
    numVenta: datos.numVenta,
    cliente: {
        connect: {
            id: datos.clienteId
        }
    },
    empleado: {
        connect: {
            id: datos.empleadoId
        }
    },
    ...(datos.fecha !== undefined && {
        fecha: datos.fecha
    }),
    subtotal: new Prisma.Decimal(datos.subtotal),
    descuento: new Prisma.Decimal(datos.descuento ?? 0),
    impuestos: new Prisma.Decimal(datos.impuestos ?? 0),
    total: new Prisma.Decimal(datos.total),
    estado: datos.estado ?? 'pendiente',
    tipoComprobante: datos.tipoComprobante ?? 'Factura'
},
        });

        return venta.id;
    } catch (error){ 
        if (error instanceof HttpError) throw error;
        if (error instanceof Prisma.PrismaClientKnownRequestError) {
            if (error.code === 'P2003') throw new HttpError(409, "El cliente o empleado indicado no existe");
            else if (error.code === 'P2002') throw new HttpError(409, "El número de venta ya está registrado");
        }
        throw new HttpError(500, "Error al registrar la venta");
    }
}

// Actualizar los datos de una venta
async function actualizar(id: number, datos: DatosActualizarVenta) {
    try {
        const venta = await prisma.venta.findUnique({
            where: { id }
        });

        if (!venta) throw new HttpError(404, "Venta no encontrada");

        const {clienteId, empleadoId, subtotal, descuento, impuestos, total, ...DatosVenta} = datos;

        const ventaActualizada = await prisma.venta.update({
            where: {id},
            data: {
                ...DatosVenta,
                ...(clienteId !== undefined && {cliente: {
                    connect: { id: clienteId }
                }}),
                ...(empleadoId !== undefined && { empleado: {
                    connect: {id: empleadoId}
                }}),
                 ...(subtotal !== undefined && {
                    subtotal: new Prisma.Decimal(subtotal)
                }),

                ...(descuento !== undefined && {
                    descuento: new Prisma.Decimal(descuento)
                }),

                ...(impuestos !== undefined && {
                    impuestos: new Prisma.Decimal(impuestos)
                }),

                ...(total !== undefined && {
                    total: new Prisma.Decimal(total)
                })
            }
        });

        return ventaActualizada;
    } catch (error) {
        if (error instanceof HttpError) throw error;
        throw new HttpError(500, "No se pudo actualizar la venta");
    }
}


 // Eliminar -- Soft delete
async function eliminar(id: number) {
    try {
        const venta = await prisma.venta.findUnique({
            where: { id }
        });

        if (!venta) throw new HttpError(404, "Venta no encontrada");
        if (venta.estado == "anulada") throw new HttpError(409, "La venta está anulada");

        await prisma.venta.update({
            where: {id},
            data: {
                estado: 'anulada'
            }
        })
    } catch (error) {
        if (error instanceof HttpError) throw error;
        throw new HttpError(500, "No se pudo anular la venta");
    }
} 

async function listarEliminadas() {
    try {
        const eliminado = await prisma.venta.findMany({
            where: {
                eliminado: true
            },
            include: {
                cliente: true,
                empleado: true,
                factura: true,
                reembolsos: true
            }, orderBy: {
                deletedAt: 'desc'
            }
        });

        return eliminado;
    } catch (error) {
        if (error instanceof HttpError) throw error;
        throw new HttpError(500, "No se pudo listar las ventas eliminadas");
    }
}

export {
    listar,
    obtener,
    obtenerPorNumero,
    obtenerPorCliente,
    obtenerPorEmpleado,
    obtenerPorEstado,
    crear,
    actualizar,
    eliminar,
    listarEliminadas
};