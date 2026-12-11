
import { prisma } from '../config/prisma.js';
import { Prisma } from '../generated/prisma/client.js';
import { HttpError } from '../utils/http.js';


// Datos para crear un producto
interface DatosProducto {
    codigo: string;
    nombre: string;
    descripcion?: string | null;
    precio: number;
    peso?: number | null;
    stockMinimo?: number;
    stock?: number;
    categoriaId: number;
    proveedorId: number;
    marcaId: number;
    imagen?: string | null;
    activo?: boolean;
    unidadmedidaId: number;
    impuestoId: number;
}


// Datos permitidos para actualizar un producto
type DatosActualizarProducto = Partial<
    Omit<DatosProducto, 'codigo'>
> & {
    codigo?: string;
};


// Relaciones que se devolverán con el producto
const relacionesProducto = {
    categoria: true,
    proveedor: true,
    marca: true,
    unidadMedida: true,
    impuesto: true
} satisfies Prisma.ProductoInclude;


// Listar productos
async function listar() {
    try {
        return await prisma.producto.findMany({
            include: relacionesProducto,
            orderBy: {
                id: 'asc'
            }
        });

    } catch (error) {
        if (error instanceof HttpError) throw error;

        throw new HttpError(500, "Error al listar los productos");
    }
}


// Obtener producto por ID
async function obtener(id: number) {
    try {
        const producto = await prisma.producto.findUnique({
            where: { id },
            include: relacionesProducto
        });

        if (!producto) {
            throw new HttpError(404, "Producto no encontrado");
        }

        return producto;

    } catch (error) {
        if (error instanceof HttpError) throw error;

        throw new HttpError(500, "Error al obtener el producto");
    }
}


// Obtener producto por código
async function obtenerPorCodigo(codigo: string) {
    try {
        const producto = await prisma.producto.findUnique({
            where: { codigo },
            include: relacionesProducto
        });

        if (!producto) {
            throw new HttpError(404, "Producto no encontrado");
        }

        return producto;

    } catch (error) {
        if (error instanceof HttpError) throw error;

        throw new HttpError(500, "Error al buscar el producto por código");
    }
}


// Obtener productos por categoría
async function obtenerPorCategoria(categoriaId: number) {
    try {
        return await prisma.producto.findMany({
            where: { categoriaId },
            include: relacionesProducto,
            orderBy: {
                nombre: 'asc'
            }
        });

    } catch (error) {
        if (error instanceof HttpError) throw error;

        throw new HttpError(500, "Error al obtener los productos de la categoría");
    }
}


// Obtener productos por proveedor
async function obtenerPorProveedor(proveedorId: number) {
    try {
        return await prisma.producto.findMany({
            where: { proveedorId },
            include: relacionesProducto,
            orderBy: {
                nombre: 'asc'
            }
        });

    } catch (error) {
        if (error instanceof HttpError) throw error;

        throw new HttpError(500, "Error al obtener los productos del proveedor");
    }
}


// Obtener productos por marca
async function obtenerPorMarca(marcaId: number) {
    try {
        return await prisma.producto.findMany({
            where: { marcaId },
            include: relacionesProducto,
            orderBy: {
                nombre: 'asc'
            }
        });

    } catch (error) {
        if (error instanceof HttpError) throw error;

        throw new HttpError(500, "Error al obtener los productos de la marca");
    }
}


// Obtener productos por estado
async function obtenerPorEstado(activo: boolean) {
    try {
        return await prisma.producto.findMany({
            where: { activo },
            include: relacionesProducto,
            orderBy: {
                nombre: 'asc'
            }
        });

    } catch (error) {
        if (error instanceof HttpError) throw error;

        throw new HttpError(500, "Error al obtener los productos por estado");
    }
}


// Crear producto
async function crear(datos: DatosProducto) {
    try {
        // Validar precio
        if (!Number.isFinite(datos.precio) || datos.precio <= 0) {
            throw new HttpError(400, "El precio debe ser mayor a cero");
        }

        // Validar peso
        if (
            datos.peso !== undefined &&
            datos.peso !== null &&
            (!Number.isFinite(datos.peso) || datos.peso <= 0)
        ) {
            throw new HttpError(400, "El peso debe ser mayor a cero");
        }

        // Validar stock
        if (
            !Number.isInteger(datos.stock ?? 0) ||
            (datos.stock ?? 0) < 0 ||
            !Number.isInteger(datos.stockMinimo ?? 0) ||
            (datos.stockMinimo ?? 0) < 0
        ) {
            throw new HttpError(400, "Las cantidades de stock no son válidas");
        }

       const producto = await prisma.producto.create({
            data: {
              codigo: datos.codigo,
              nombre: datos.nombre,
            ...(datos.descripcion !== undefined && { descripcion: datos.descripcion }),
            precio: datos.precio,
            ...(datos.peso !== undefined && { peso: datos.peso }),
            stockMinimo: datos.stockMinimo ?? 0,
            stock: datos.stock ?? 0,
            ...(datos.imagen !== undefined && { imagen: datos.imagen }),
            activo: datos.activo ?? true,
            categoria: { connect: { id: datos.categoriaId}},
            proveedor: { connect: { id: datos.proveedorId }},
            marca: { connect: { id: datos.marcaId }},
            unidadMedida: { connect: { id: datos.unidadmedidaId }},
            impuesto: { connect: { id: datos.impuestoId }}
          }
        });

        return producto.id;

    } catch (error) {
        if (error instanceof HttpError) throw error;

        if (error instanceof Prisma.PrismaClientKnownRequestError) {
            if (error.code === 'P2002') {
                throw new HttpError(409, "Ya existe un producto con ese código");
            }

            if (error.code === 'P2003') {
                throw new HttpError(
                    409,
                    "La categoría, proveedor, marca, unidad de medida o impuesto no existen"
                );
            }
        }

        throw new HttpError(500, "Error al crear el producto");
    }
}


// Actualizar producto
async function actualizar(
    id: number,
    datos: DatosActualizarProducto
) {
    try {
        const producto = await prisma.producto.findUnique({
            where: { id }
        });

        if (!producto) {
            throw new HttpError(404, "Producto no encontrado");
        }

        // Validar precio
        if (
            datos.precio !== undefined &&
            (!Number.isFinite(datos.precio) || datos.precio <= 0)
        ) {
            throw new HttpError(400, "El precio debe ser mayor a cero");
        }

        // Validar peso
        if (
            datos.peso !== undefined &&
            datos.peso !== null &&
            (!Number.isFinite(datos.peso) || datos.peso <= 0)
        ) {
            throw new HttpError(400, "El peso debe ser mayor a cero");
        }

        // Validar stock mínimo
        if (
            datos.stockMinimo !== undefined &&
            (!Number.isInteger(datos.stockMinimo) || datos.stockMinimo < 0)
        ) {
            throw new HttpError(400, "El stock mínimo no es válido");
        }

        // Validar stock
        if (
            datos.stock !== undefined &&
            (!Number.isInteger(datos.stock) || datos.stock < 0)
        ) {
            throw new HttpError(400, "El stock no es válido");
        }

        const stockFinal = datos.stock ?? producto.stock;
        const stockMinimoFinal = datos.stockMinimo ?? producto.stockMinimo;

        if (stockFinal < 0 || stockMinimoFinal < 0) {
            throw new HttpError(400, "Las cantidades de stock no son válidas");
        }

        const actualizado = await prisma.producto.update({
            where: { id },
            data: {
                ...(datos.codigo !== undefined && {
                    codigo: datos.codigo
                }),

                ...(datos.nombre !== undefined && {
                    nombre: datos.nombre
                }),

                ...(datos.descripcion !== undefined && {
                    descripcion: datos.descripcion
                }),

                ...(datos.precio !== undefined && {
                    precio: datos.precio
                }),

                ...(datos.peso !== undefined && {
                    peso: datos.peso
                }),

                ...(datos.stockMinimo !== undefined && {
                    stockMinimo: datos.stockMinimo
                }),

                ...(datos.stock !== undefined && {
                    stock: datos.stock
                }),

                ...(datos.imagen !== undefined && {
                    imagen: datos.imagen
                }),

                ...(datos.activo !== undefined && {
                    activo: datos.activo
                }),

                ...(datos.categoriaId !== undefined && {
                    categoria: {
                        connect: { id: datos.categoriaId }
                    }
                }),

                ...(datos.proveedorId !== undefined && {
                    proveedor: {
                        connect: { id: datos.proveedorId }
                    }
                }),

                ...(datos.marcaId !== undefined && {
                    marca: {
                        connect: { id: datos.marcaId }
                    }
                }),

                ...(datos.unidadmedidaId !== undefined && {
                    unidadMedida: {
                        connect: { id: datos.unidadmedidaId }
                    }
                }),

                ...(datos.impuestoId !== undefined && {
                    impuesto: {
                        connect: { id: datos.impuestoId }
                    }
                })
            },
            include: relacionesProducto
        });

        return actualizado;

    } catch (error) {
        if (error instanceof HttpError) throw error;

        if (error instanceof Prisma.PrismaClientKnownRequestError) {
            if (error.code === 'P2002') {
                throw new HttpError(409, "Ya existe un producto con ese código");
            }

            if (error.code === 'P2003') {
                throw new HttpError(
                    409,
                    "Alguna de las relaciones indicadas no existe"
                );
            }

            if (error.code === 'P2025') {
                throw new HttpError(404, "Producto o relación no encontrada");
            }
        }

        throw new HttpError(500, "Error al actualizar el producto");
    }
}


// Modificar stock del producto
async function modificarStock(
    id: number,
    cantidad: number,
    operacion: 'incrementar' | 'descontar'
) {
    try {
        if (!Number.isInteger(cantidad) || cantidad <= 0) {
            throw new HttpError(400, "La cantidad debe ser un entero positivo");
        }

        const resultado = await prisma.producto.updateMany({
            where: {
                id,
                ...(operacion === 'descontar' && {
                    stock: {
                        gte: cantidad
                    }
                })
            },
            data: {
                stock: operacion === 'incrementar'
                    ? { increment: cantidad }
                    : { decrement: cantidad }
            }
        });

        if (resultado.count === 0) {
            throw new HttpError(
                409,
                "Producto inexistente o stock insuficiente"
            );
        }

        return await prisma.producto.findUnique({
            where: { id },
            include: relacionesProducto
        });

    } catch (error) {
        if (error instanceof HttpError) throw error;

        throw new HttpError(500, "Error al modificar el stock del producto");
    }
}


// Desactivar producto (baja lógica)
async function desactivar(id: number) {
    try {
        const resultado = await prisma.producto.updateMany({
            where: {
                id,
                activo: true
            },
            data: {
                activo: false
            }
        });

        if (resultado.count === 0) {
            throw new HttpError(
                404,
                "Producto inexistente o ya desactivado"
            );
        }

        return {
            mensaje: "Producto desactivado correctamente"
        };

    } catch (error) {
        if (error instanceof HttpError) throw error;

        throw new HttpError(500, "Error al desactivar el producto");
    }
}


// Activar producto
async function activar(id: number) {
    try {
        const resultado = await prisma.producto.updateMany({
            where: {
                id,
                activo: false
            },
            data: {
                activo: true
            }
        });

        if (resultado.count === 0) {
            throw new HttpError(
                404,
                "Producto inexistente o ya activo"
            );
        }

        return {
            mensaje: "Producto activado correctamente"
        };

    } catch (error) {
        if (error instanceof HttpError) throw error;

        throw new HttpError(500, "Error al activar el producto");
    }
}


// Eliminar producto físicamente
async function eliminar(id: number) {
    try {
        await prisma.producto.delete({
            where: { id }
        });

        return {
            mensaje: "Producto eliminado correctamente"
        };

    } catch (error) {
        if (error instanceof HttpError) throw error;

        if (error instanceof Prisma.PrismaClientKnownRequestError) {
            if (error.code === 'P2025') {
                throw new HttpError(404, "Producto no encontrado");
            }

            if (error.code === 'P2003') {
                throw new HttpError(
                    409,
                    "No se puede eliminar el producto porque tiene registros relacionados"
                );
            }
        }

        throw new HttpError(500, "Error al eliminar el producto");
    }
}


export {
    listar,
    obtener,
    obtenerPorCodigo,
    obtenerPorCategoria,
    obtenerPorProveedor,
    obtenerPorMarca,
    obtenerPorEstado,
    crear,
    actualizar,
    modificarStock,
    desactivar,
    activar,
    eliminar
};
