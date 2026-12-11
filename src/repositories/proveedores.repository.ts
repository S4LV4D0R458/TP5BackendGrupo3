
import { prisma } from '../config/prisma.js';
import {
    Prisma
} from '../generated/prisma/client.js';
import { HttpError } from '../utils/http.js';

// Datos para crear un proveedor.
interface DatosProveedor {
    nombre: string;
    contacto: string;
    telefono: string;
    email: string;
    direccion: string;
    ciudad: string;
    activo?: boolean;
    cuit: string;
    provincia: string;
    pais: string;
    codigoPostal: string;
    notas?: string | null;
    plazoEntrega: number;
    diasEntrega: number;
    condicionFiscal?: string;
}

// Datos para actualizar un proveedor.
type DatosActualizarProveedor = Partial<DatosProveedor>;

// Listar todos los proveedores no eliminados.
async function listar() {
    try {
        const proveedores = await prisma.proveedor.findMany({
            where: {
                deletedAt: null
            },
            orderBy: {
                createdAt: 'desc'
            }
        });

        return proveedores;

    } catch (error) {
        if (error instanceof HttpError) throw error;

        throw new HttpError(
            500,
            "Error al cargar los proveedores"
        );
    }
}

// Obtener un proveedor por ID.
async function obtener(id: number) {
    try {
        const proveedor = await prisma.proveedor.findFirst({
            where: {
                id,
                deletedAt: null
            },
            include: {
                productos: true
            }
        });

        if (!proveedor) {
            throw new HttpError(404, "Proveedor no encontrado");
        }

        return proveedor;

    } catch (error) {
        if (error instanceof HttpError) throw error;

        throw new HttpError(
            500,
            "Error al obtener el proveedor"
        );
    }
}

// Obtener proveedores por nombre.
async function obtenerPorNombre(nombre: string) {
    try {
        const proveedores = await prisma.proveedor.findMany({
            where: {
                nombre: {
                    contains: nombre
                },
                deletedAt: null
            },
            orderBy: {
                nombre: 'asc'
            }
        });

        return proveedores;

    } catch (error) {
        if (error instanceof HttpError) throw error;

        throw new HttpError(
            500,
            "Error al obtener los proveedores por nombre"
        );
    }
}

// Obtener un proveedor por CUIT.
async function obtenerPorCuit(cuit: string) {
    try {
        const proveedor = await prisma.proveedor.findFirst({
            where: {
                cuit,
                deletedAt: null
            }
        });

        if (!proveedor) {
            throw new HttpError(404, "Proveedor no encontrado");
        }

        return proveedor;

    } catch (error) {
        if (error instanceof HttpError) throw error;

        throw new HttpError(
            500,
            "Error al obtener el proveedor por CUIT"
        );
    }
}

// Obtener proveedores por ciudad.
async function obtenerPorCiudad(ciudad: string) {
    try {
        const proveedores = await prisma.proveedor.findMany({
            where: {
                ciudad: {
                    contains: ciudad
                },
                deletedAt: null
            },
            orderBy: {
                nombre: 'asc'
            }
        });

        return proveedores;

    } catch (error) {
        if (error instanceof HttpError) throw error;

        throw new HttpError(
            500,
            "Error al obtener los proveedores por ciudad"
        );
    }
}

// Obtener proveedores por provincia.
async function obtenerPorProvincia(provincia: string) {
    try {
        const proveedores = await prisma.proveedor.findMany({
            where: {
                provincia: {
                    contains: provincia
                },
                deletedAt: null
            },
            orderBy: {
                nombre: 'asc'
            }
        });

        return proveedores;

    } catch (error) {
        if (error instanceof HttpError) throw error;

        throw new HttpError(
            500,
            "Error al obtener los proveedores por provincia"
        );
    }
}

// Obtener proveedores activos.
async function obtenerActivos() {
    try {
        const proveedores = await prisma.proveedor.findMany({
            where: {
                activo: true,
                deletedAt: null
            },
            orderBy: {
                nombre: 'asc'
            }
        });

        return proveedores;

    } catch (error) {
        if (error instanceof HttpError) throw error;

        throw new HttpError(
            500,
            "Error al obtener los proveedores activos"
        );
    }
}

// Obtener proveedores inactivos.
async function obtenerInactivos() {
    try {
        const proveedores = await prisma.proveedor.findMany({
            where: {
                activo: false,
                deletedAt: null
            },
            orderBy: {
                nombre: 'asc'
            }
        });

        return proveedores;

    } catch (error) {
        if (error instanceof HttpError) throw error;

        throw new HttpError(
            500,
            "Error al obtener los proveedores inactivos"
        );
    }
}

// Obtener proveedores eliminados lógicamente.
async function obtenerEliminados() {
    try {
        const proveedores = await prisma.proveedor.findMany({
            where: {
                deletedAt: {
                    not: null
                }
            },
            orderBy: {
                deletedAt: 'desc'
            }
        });

        return proveedores;

    } catch (error) {
        if (error instanceof HttpError) throw error;

        throw new HttpError(
            500,
            "Error al obtener los proveedores eliminados"
        );
    }
}

// Obtener productos asociados a un proveedor.
async function obtenerProductos(id: number) {
    try {
        const proveedor = await prisma.proveedor.findFirst({
            where: {
                id,
                deletedAt: null
            },
            include: {
                productos: true
            }
        });

        if (!proveedor) {
            throw new HttpError(404, "Proveedor no encontrado");
        }

        return proveedor.productos;

    } catch (error) {
        if (error instanceof HttpError) throw error;

        throw new HttpError(
            500,
            "Error al obtener los productos del proveedor"
        );
    }
}

// Crear un proveedor.
async function crear(datos: DatosProveedor) {
    try {
        const proveedor = await prisma.proveedor.create({
            data: {
                nombre: datos.nombre,
                contacto: datos.contacto,
                telefono: datos.telefono,
                email: datos.email,
                direccion: datos.direccion,
                ciudad: datos.ciudad,
                activo: datos.activo ?? true,
                cuit: datos.cuit,
                provincia: datos.provincia,
                pais: datos.pais,
                codigoPostal: datos.codigoPostal,
                notas: datos.notas ?? null,
                plazoEntrega: datos.plazoEntrega,
                diasEntrega: datos.diasEntrega,
                condicionFiscal: datos.condicionFiscal ?? "Consumidor Final"
            }
        });

        return proveedor.id;

    } catch (error) {
        if (error instanceof HttpError) throw error;

        if (error instanceof Prisma.PrismaClientKnownRequestError) {
            if (error.code === 'P2002') {
                throw new HttpError(
                    409,
                    "Ya existe un proveedor con el CUIT indicado"
                );
            }
        }

        throw new HttpError(
            500,
            "Error al registrar el proveedor"
        );
    }
}

// Actualizar un proveedor.
async function actualizar(
    id: number,
    datos: DatosActualizarProveedor
) {
    try {
        const proveedor = await prisma.proveedor.findFirst({
            where: {
                id,
                deletedAt: null
            }
        });

        if (!proveedor) {
            throw new HttpError(404, "Proveedor no encontrado");
        }

        const proveedorActualizado = await prisma.proveedor.update({
            where: { id },
            data: datos
        });

        return proveedorActualizado;

    } catch (error) {
        if (error instanceof HttpError) throw error;

        if (error instanceof Prisma.PrismaClientKnownRequestError) {
            if (error.code === 'P2002') {
                throw new HttpError(
                    409,
                    "Ya existe un proveedor con el CUIT indicado"
                );
            }
        }

        throw new HttpError(
            500,
            "No se pudo actualizar el proveedor"
        );
    }
}

// Eliminar un proveedor (Soft Delete).
async function eliminar(id: number) {
    try {
        const proveedor = await prisma.proveedor.findFirst({
            where: {
                id,
                deletedAt: null
            }
        });

        if (!proveedor) {
            throw new HttpError(404, "Proveedor no encontrado");
        }

        await prisma.proveedor.update({
            where: { id },
            data: {
                deletedAt: new Date(),
                activo: false
            }
        });

    } catch (error) {
        if (error instanceof HttpError) throw error;

        throw new HttpError(
            500,
            "No se pudo eliminar el proveedor"
        );
    }
}

// Restaurar un proveedor eliminado.
async function restaurar(id: number) {
    try {
        const proveedor = await prisma.proveedor.findFirst({
            where: {
                id,
                deletedAt: {
                    not: null
                }
            }
        });

        if (!proveedor) {
            throw new HttpError(
                404,
                "Proveedor eliminado no encontrado"
            );
        }

        const proveedorRestaurado = await prisma.proveedor.update({
            where: { id },
            data: {
                deletedAt: null,
                activo: true
            }
        });

        return proveedorRestaurado;

    } catch (error) {
        if (error instanceof HttpError) throw error;

        throw new HttpError(
            500,
            "No se pudo restaurar el proveedor"
        );
    }
}

export {
    listar,
    obtener,
    obtenerPorNombre,
    obtenerPorCuit,
    obtenerPorCiudad,
    obtenerPorProvincia,
    obtenerActivos,
    obtenerInactivos,
    obtenerEliminados,
    obtenerProductos,
    crear,
    actualizar,
    eliminar,
    restaurar
};