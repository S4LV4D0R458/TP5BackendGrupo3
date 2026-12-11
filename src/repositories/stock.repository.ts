
import { prisma } from '../config/prisma.js';
import { Prisma } from '../generated/prisma/client.js';
import { HttpError } from '../utils/http.js';

interface DatosStock {
    productoId: number;
    sucursalId: number;
    cantidad?: number;
    stockReservado?: number;
}

type DatosActualizarStock = Partial<
    Pick<DatosStock, 'cantidad' | 'stockReservado'>
>;


// Listar existencias
async function listar() {
    try {
        return await prisma.stock.findMany({
            include: {
                producto: true,
                sucursal: true
            },
            orderBy: {
                sucursalId: 'asc'
            }
        });

    } catch (error) {
        if (error instanceof HttpError) throw error;
        throw new HttpError(500, "Error al listar las existencias");
    }
}


// Obtener Stock por ID
async function obtener(id: number) {
    try {
        const stock = await prisma.stock.findUnique({
            where: { id },
            include: {
                producto: true,
                sucursal: true
            }
        });

        if (!stock) throw new HttpError(404, "Stock no encontrado");

        return stock;

    } catch (error) {
        if (error instanceof HttpError) throw error;
        throw new HttpError(500, "Error al obtener el stock");
    }
}


// Obtener Stock por Producto
async function obtenerPorProducto(productoId: number) {
    try {
        return await prisma.stock.findMany({
            where: { productoId },
            include: {
                producto: true,
                sucursal: true
            }
        });

    } catch (error) {
        if (error instanceof HttpError) throw error;
        throw new HttpError(500, "Error al obtener el stock del producto");
    }
}


// Obtener Stock por Sucursal
async function obtenerPorSucursal(sucursalId: number) {
    try {
        return await prisma.stock.findMany({
            where: { sucursalId },
            include: {
                producto: true,
                sucursal: true
            }
        });

    } catch (error) {
        if (error instanceof HttpError) throw error;
        throw new HttpError(500, "Error al obtener el stock de la sucursal");
    }
}


// Obtener Stock por Producto y Sucursal
async function obtenerPorProductoSucursal(
    productoId: number,
    sucursalId: number
) {
    try {
        const stock = await prisma.stock.findUnique({
            where: {
                productoId_sucursalId: {
                    productoId,
                    sucursalId
                }
            },
            include: {
                producto: true,
                sucursal: true
            }
        });

        if (!stock) throw new HttpError(404, "Stock no encontrado");

        return stock;

    } catch (error) {
        if (error instanceof HttpError) throw error;
        throw new HttpError(500, "Error al buscar el stock");
    }
}


// Crear Stock inicial
async function crear(datos: DatosStock) {
    try {
        const stock = await prisma.stock.create({
            data: {
                cantidad: datos.cantidad ?? 0,
                stockReservado: datos.stockReservado ?? 0,
                producto: {
                    connect: { id: datos.productoId }
                },
                sucursal: {
                    connect: { id: datos.sucursalId }
                }
            }
        });

        return stock.id;

    } catch (error) {
        if (error instanceof HttpError) throw error;

        if (error instanceof Prisma.PrismaClientKnownRequestError) {
            if (error.code === 'P2002') {
                throw new HttpError(409, "Ya existe stock para ese producto en esa sucursal");
            }

            if (error.code === 'P2003') {
                throw new HttpError(409, "El producto o la sucursal no existen");
            }
        }

        throw new HttpError(500, "Error al crear el stock");
    }
}


// Actualizar Stock
async function actualizar(id: number, datos: DatosActualizarStock) {
    try {
        const stock = await prisma.stock.findUnique({
            where: { id }
        });

        if (!stock) throw new HttpError(404, "Stock no encontrado");

        const cantidad = datos.cantidad ?? stock.cantidad;
        const reservado = datos.stockReservado ?? stock.stockReservado;

        if (cantidad < 0 || reservado < 0 || reservado > cantidad) {
            throw new HttpError(400, "Las cantidades de stock no son válidas");
        }

        return await prisma.stock.update({
            where: { id },
            data: datos,
            include: {
                producto: true,
                sucursal: true
            }
        });

    } catch (error) {
        if (error instanceof HttpError) throw error;
        throw new HttpError(500, "Error al actualizar el stock");
    }
}


// Incrementar o descontar existencias
async function modificarCantidad(
    id: number,
    cantidad: number,
    operacion: 'incrementar' | 'descontar'
) {
    try {
        if (!Number.isInteger(cantidad) || cantidad <= 0) {
            throw new HttpError(400, "La cantidad debe ser un entero positivo");
        }

        const resultado = await prisma.stock.updateMany({
            where: {
                id,
                ...(operacion === 'descontar' && {
                    cantidad: {
                        gte: cantidad
                    },
                    AND: {
                        cantidad: {
                            gte: cantidad
                        }
                    }
                })
            },
            data: {
                cantidad: operacion === 'incrementar'
                    ? { increment: cantidad }
                    : { decrement: cantidad }
            }
        });

        if (resultado.count === 0) {
            throw new HttpError(
                409,
                "Stock inexistente o cantidad disponible insuficiente"
            );
        }

        return await prisma.stock.findUnique({
            where: { id },
            include: {
                producto: true,
                sucursal: true
            }
        });

    } catch (error) {
        if (error instanceof HttpError) throw error;
        throw new HttpError(500, "Error al modificar las existencias");
    }
}


// Eliminar Stock sin existencias ni reservas
async function eliminar(id: number) {
    try {
        const resultado = await prisma.stock.deleteMany({
            where: {
                id,
                cantidad: 0,
                stockReservado: 0
            }
        });

        if (resultado.count === 0) {
            throw new HttpError(
                409,
                "No se puede eliminar un stock inexistente o con cantidades registradas"
            );
        }

        return {
            mensaje: "Stock eliminado correctamente"
        };

    } catch (error) {
        if (error instanceof HttpError) throw error;
        throw new HttpError(500, "Error al eliminar el stock");
    }
}


export {
    listar,
    obtener,
    obtenerPorProducto,
    obtenerPorSucursal,
    obtenerPorProductoSucursal,
    crear,
    actualizar,
    modificarCantidad,
    eliminar
};
