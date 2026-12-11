
import { prisma } from '../config/prisma.js';
import {
    Prisma
} from '../generated/prisma/client.js';
import { HttpError } from '../utils/http.js';

// Datos para crear un detalle de pedido.
interface DatosDetallePedido {
    pedidoId: number;
    productoId: number;
    cantidad: number;
    precioCU: number | string;
    descuento?: number | string;
    porcentajeIVA?: number | string;
}

// Datos para actualizar un detalle de pedido.
type DatosActualizarDetallePedido = Partial<
    Omit<DatosDetallePedido, 'pedidoId' | 'productoId'>
>;

// Calcular los importes de un detalle de pedido.
function calcularImportes(datos: {
    cantidad: number;
    precioCU: number | string | Prisma.Decimal;
    descuento?: number | string | Prisma.Decimal | undefined;
    porcentajeIVA?: number | string | Prisma.Decimal | undefined;
}) {
    const cantidad = datos.cantidad;

    const precioCU = new Prisma.Decimal(datos.precioCU);

    const descuento = new Prisma.Decimal(
        datos.descuento ?? 0
    );

    const porcentajeIVA = new Prisma.Decimal(
        datos.porcentajeIVA ?? 0
    );

    // Validar cantidad.
    if (!Number.isInteger(cantidad) || cantidad <= 0) {
        throw new HttpError(
            400,
            "La cantidad debe ser un entero mayor a cero"
        );
    }

    // Validar precio unitario.
    if (!precioCU.isFinite() || precioCU.lessThan(0)) {
        throw new HttpError(
            400,
            "El precio unitario debe ser un número válido no negativo"
        );
    }

    // Validar descuento.
    if (
        !descuento.isFinite() ||
        descuento.lessThan(0) ||
        descuento.greaterThan(1)
    ) {
        throw new HttpError(
            400,
            "El descuento debe estar entre 0 y 1"
        );
    }

    // Validar porcentaje de IVA.
    if (
        !porcentajeIVA.isFinite() ||
        porcentajeIVA.lessThan(0) ||
        porcentajeIVA.greaterThan(100)
    ) {
        throw new HttpError(
            400,
            "El porcentaje de IVA debe estar entre 0 y 100"
        );
    }

    // Calcular subtotal.
    const subtotal = precioCU
        .mul(cantidad)
        .mul(new Prisma.Decimal(1).minus(descuento))
        .toDecimalPlaces(2, Prisma.Decimal.ROUND_HALF_UP);

    // Calcular importe de IVA.
    const importeIVA = subtotal
        .mul(porcentajeIVA)
        .div(100)
        .toDecimalPlaces(2, Prisma.Decimal.ROUND_HALF_UP);

    // Calcular total de línea.
    const totalLinea = subtotal
        .plus(importeIVA)
        .toDecimalPlaces(2, Prisma.Decimal.ROUND_HALF_UP);

    return {
        subtotal,
        importeIVA,
        totalLinea
    };
}

// Listar todos los detalles de pedido.
async function listar() {
    try {
        const detalles = await prisma.detallePedido.findMany({
            orderBy: {
                createdAt: 'desc'
            }
        });

        return detalles;

    } catch (error) {
        if (error instanceof HttpError) throw error;

        throw new HttpError(
            500,
            "Error al cargar los detalles de pedido"
        );
    }
}

// Obtener un detalle por su clave primaria compuesta.
async function obtener(
    pedidoId: number,
    productoId: number
) {
    try {
        const detalle = await prisma.detallePedido.findUnique({
            where: {
                pedidoId_productoId: {
                    pedidoId,
                    productoId
                }
            }
        });

        if (!detalle) {
            throw new HttpError(
                404,
                "Detalle de pedido no encontrado"
            );
        }

        return detalle;

    } catch (error) {
        if (error instanceof HttpError) throw error;

        throw new HttpError(
            500,
            "Error al obtener el detalle de pedido"
        );
    }
}

// Obtener un detalle con sus relaciones.
async function obtenerRelaciones(
    pedidoId: number,
    productoId: number
) {
    try {
        const detalle = await prisma.detallePedido.findUnique({
            where: {
                pedidoId_productoId: {
                    pedidoId,
                    productoId
                }
            },
            include: {
                pedido: true,
                producto: true
            }
        });

        if (!detalle) {
            throw new HttpError(
                404,
                "No se encuentra el detalle de pedido relacionado con su pedido y producto"
            );
        }

        return detalle;

    } catch (error) {
        if (error instanceof HttpError) throw error;

        throw new HttpError(
            500,
            "Error al buscar el detalle de pedido con sus relaciones"
        );
    }
}

// Obtener todos los detalles pertenecientes a un pedido.
async function obtenerPorPedido(pedidoId: number) {
    try {
        const detalles = await prisma.detallePedido.findMany({
            where: {
                pedidoId
            },
            include: {
                producto: true
            },
            orderBy: {
                productoId: 'asc'
            }
        });

        return detalles;

    } catch (error) {
        if (error instanceof HttpError) throw error;

        throw new HttpError(
            500,
            "Error al obtener los detalles del pedido"
        );
    }
}

// Obtener todos los pedidos en los que participa un producto.
async function obtenerPorProducto(productoId: number) {
    try {
        const detalles = await prisma.detallePedido.findMany({
            where: {
                productoId
            },
            include: {
                pedido: true
            },
            orderBy: {
                createdAt: 'desc'
            }
        });

        return detalles;

    } catch (error) {
        if (error instanceof HttpError) throw error;

        throw new HttpError(
            500,
            "Error al obtener los detalles del producto"
        );
    }
}

// Obtener detalles de un pedido con todas sus relaciones.
async function obtenerPorPedidoRelaciones(pedidoId: number) {
    try {
        const detalles = await prisma.detallePedido.findMany({
            where: {
                pedidoId
            },
            include: {
                pedido: true,
                producto: true
            },
            orderBy: {
                productoId: 'asc'
            }
        });

        return detalles;

    } catch (error) {
        if (error instanceof HttpError) throw error;

        throw new HttpError(
            500,
            "Error al obtener los detalles del pedido con sus relaciones"
        );
    }
}

// Crear un detalle de pedido.
async function crear(datos: DatosDetallePedido) {
    try {
        // Verificar existencia del pedido.
        const pedido = await prisma.pedido.findUnique({
            where: {
                id: datos.pedidoId
            }
        });

        if (!pedido) {
            throw new HttpError(
                404,
                "Pedido no encontrado"
            );
        }

        // Verificar existencia del producto.
        const producto = await prisma.producto.findUnique({
            where: {
                id: datos.productoId
            }
        });

        if (!producto) {
            throw new HttpError(
                404,
                "Producto no encontrado"
            );
        }

        // Calcular importes.
        const importes = calcularImportes({
            cantidad: datos.cantidad,
            precioCU: datos.precioCU,
            descuento: datos.descuento,
            porcentajeIVA: datos.porcentajeIVA
        });

        // Crear detalle con importes calculados.
        const detalle = await prisma.detallePedido.create({
            data: {
                pedidoId: datos.pedidoId,
                productoId: datos.productoId,
                cantidad: datos.cantidad,
                precioCU: datos.precioCU,
                descuento: datos.descuento ?? 0,
                porcentajeIVA: datos.porcentajeIVA ?? 0,
                subtotal: importes.subtotal,
                importeIVA: importes.importeIVA,
                totalLinea: importes.totalLinea
            }
        });

        return detalle;

    } catch (error) {
        if (error instanceof HttpError) throw error;

        if (error instanceof Prisma.PrismaClientKnownRequestError) {
            if (error.code === 'P2002') {
                throw new HttpError(
                    409,
                    "Ya existe un detalle para este producto en el pedido indicado"
                );
            }

            if (error.code === 'P2003') {
                throw new HttpError(
                    404,
                    "El pedido o producto indicado no existe"
                );
            }
        }

        throw new HttpError(
            500,
            "Error al registrar el detalle de pedido"
        );
    }
}

// Actualizar un detalle de pedido.
async function actualizar(
    pedidoId: number,
    productoId: number,
    datos: DatosActualizarDetallePedido
) {
    try {
        // Verificar existencia del detalle.
        const detalle = await prisma.detallePedido.findUnique({
            where: {
                pedidoId_productoId: {
                    pedidoId,
                    productoId
                }
            }
        });

        if (!detalle) {
            throw new HttpError(
                404,
                "Detalle de pedido no encontrado"
            );
        }

        // Recuperar valores actuales o nuevos.
        const cantidad = datos.cantidad ?? detalle.cantidad;

        const precioCU = datos.precioCU ?? detalle.precioCU;

        const descuento = datos.descuento ?? detalle.descuento;

        const porcentajeIVA =
            datos.porcentajeIVA ?? detalle.porcentajeIVA;

        // Recalcular todos los importes.
        const importes = calcularImportes({
            cantidad,
            precioCU,
            descuento,
            porcentajeIVA
        });

        // Actualizar detalle.
        const detalleActualizado = await prisma.detallePedido.update({
            where: {
                pedidoId_productoId: {
                    pedidoId,
                    productoId
                }
            },
            data: {
                cantidad,
                precioCU,
                descuento,
                porcentajeIVA,
                subtotal: importes.subtotal,
                importeIVA: importes.importeIVA,
                totalLinea: importes.totalLinea
            }
        });

        return detalleActualizado;

    } catch (error) {
        if (error instanceof HttpError) throw error;

        throw new HttpError(
            500,
            "No se pudo actualizar el detalle de pedido"
        );
    }
}

// Eliminar un detalle de pedido.
async function eliminar(
    pedidoId: number,
    productoId: number
) {
    try {
        const detalle = await prisma.detallePedido.findUnique({
            where: {
                pedidoId_productoId: {
                    pedidoId,
                    productoId
                }
            }
        });

        if (!detalle) {
            throw new HttpError(
                404,
                "Detalle de pedido no encontrado"
            );
        }

        await prisma.detallePedido.delete({
            where: {
                pedidoId_productoId: {
                    pedidoId,
                    productoId
                }
            }
        });

    } catch (error) {
        if (error instanceof HttpError) throw error;

        throw new HttpError(
            500,
            "No se pudo eliminar el detalle de pedido"
        );
    }
}

// Eliminar todos los detalles pertenecientes a un pedido.
async function eliminarPorPedido(pedidoId: number) {
    try {
        const resultado = await prisma.detallePedido.deleteMany({
            where: {
                pedidoId
            }
        });

        return resultado.count;

    } catch (error) {
        if (error instanceof HttpError) throw error;

        throw new HttpError(
            500,
            "No se pudieron eliminar los detalles del pedido"
        );
    }
}

export {
    listar,
    obtener,
    obtenerRelaciones,
    obtenerPorPedido,
    obtenerPorProducto,
    obtenerPorPedidoRelaciones,
    crear,
    actualizar,
    eliminar,
    eliminarPorPedido
};