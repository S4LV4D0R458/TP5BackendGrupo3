
import { prisma } from '../config/prisma.js';
import { Prisma } from '../generated/prisma/client.js';
import { HttpError } from '../utils/http.js';


interface DatosCategoria {
    imagen: string;
    nombre: string;
    descripcion: string;
    categoriaPadreId?: number | null;
}

type DatosActualizarCategoria = Partial<DatosCategoria>;


// Listar Categorías
async function listar() {
    try {
        const categorias = await prisma.categoria.findMany({
            include: {
                categoriaPadre: true,
                subcategorias: true,
                productos: true
            },
            orderBy: {
                nombre: 'asc'
            }
        });

        return categorias;

    } catch (error) {
        if (error instanceof HttpError) throw error;
        throw new HttpError(500, "Error al listar las categorías");
    }
}


// Obtener Categoría por ID
async function obtener(id: number) {
    try {
        const categoria = await prisma.categoria.findUnique({
            where: { id },
            include: {
                categoriaPadre: true,
                subcategorias: true,
                productos: true
            }
        });

        if (!categoria) {
            throw new HttpError(404, "Categoría no encontrada");
        }

        return categoria;

    } catch (error) {
        if (error instanceof HttpError) throw error;
        throw new HttpError(500, "Error al obtener la categoría");
    }
}


// Obtener Categoría por Nombre
async function obtenerPorNombre(nombre: string) {
    try {
        const categoria = await prisma.categoria.findFirst({
            where: {
                nombre: {
                    equals: nombre
                }
            },
            include: {
                categoriaPadre: true,
                subcategorias: true
            }
        });

        return categoria;

    } catch (error) {
        if (error instanceof HttpError) throw error;
        throw new HttpError(500, "Error al buscar la categoría por nombre");
    }
}


// Obtener Subcategorías
async function obtenerSubcategorias(categoriaPadreId: number) {
    try {
        const subcategorias = await prisma.categoria.findMany({
            where: {
                categoriaPadreId
            },
            include: {
                categoriaPadre: true,
                subcategorias: true,
                productos: true
            },
            orderBy: {
                nombre: 'asc'
            }
        });

        return subcategorias;

    } catch (error) {
        if (error instanceof HttpError) throw error;
        throw new HttpError(500, "Error al obtener las subcategorías");
    }
}


// Obtener Categorías Principales
async function obtenerPrincipales() {
    try {
        const categorias = await prisma.categoria.findMany({
            where: {
                categoriaPadreId: null
            },
            include: {
                subcategorias: true,
                productos: true
            },
            orderBy: {
                nombre: 'asc'
            }
        });

        return categorias;

    } catch (error) {
        if (error instanceof HttpError) throw error;
        throw new HttpError(500, "Error al obtener las categorías principales");
    }
}


// Crear Categoría
async function crear(datos: DatosCategoria) {
    try {
        if (
            datos.categoriaPadreId !== null &&
            datos.categoriaPadreId !== undefined
        ) {
            if (
                !Number.isInteger(datos.categoriaPadreId) ||
                datos.categoriaPadreId <= 0
            ) {
                throw new HttpError(
                    400,
                    "El ID de la categoría padre no es válido"
                );
            }
        }

        const categoria = await prisma.categoria.create({
            data: {
                imagen: datos.imagen,
                nombre: datos.nombre,
                descripcion: datos.descripcion,
                ...(datos.categoriaPadreId !== undefined && {
                    categoriaPadre: datos.categoriaPadreId === null
                        ? { disconnect: true }
                        : {
                            connect: {
                                id: datos.categoriaPadreId
                            }
                        }
                })
            }
        });

        return categoria.id;

    } catch (error) {
        if (error instanceof HttpError) throw error;

        if (error instanceof Prisma.PrismaClientKnownRequestError) {
            if (error.code === 'P2003') {
                throw new HttpError(409, "La categoría padre no existe");
            }

            if (error.code === 'P2002') {
                throw new HttpError(
                    409,
                    "Ya existe una categoría con esos datos únicos"
                );
            }
        }

        throw new HttpError(500, "Error al crear la categoría");
    }
}


// Actualizar Categoría
async function actualizar(
    id: number,
    datos: DatosActualizarCategoria
) {
    try {
        const categoria = await prisma.categoria.findUnique({
            where: { id }
        });

        if (!categoria) {
            throw new HttpError(404, "Categoría no encontrada");
        }

        // Validar categoría padre
        if (datos.categoriaPadreId !== undefined) {

            if (datos.categoriaPadreId === id) {
                throw new HttpError(
                    400,
                    "Una categoría no puede ser su propia categoría padre"
                );
            }

            if (
                datos.categoriaPadreId !== null &&
                (
                    !Number.isInteger(datos.categoriaPadreId) ||
                    datos.categoriaPadreId <= 0
                )
            ) {
                throw new HttpError(
                    400,
                    "El ID de la categoría padre no es válido"
                );
            }

            if (datos.categoriaPadreId !== null) {
                const padre = await prisma.categoria.findUnique({
                    where: {
                        id: datos.categoriaPadreId
                    }
                });

                if (!padre) {
                    throw new HttpError(
                        404,
                        "La categoría padre no existe"
                    );
                }

                // Obtener todos los descendientes
                const descendientes = await prisma.categoria.findMany({
                    select: {
                        id: true,
                        categoriaPadreId: true
                    }
                });

                const idsDescendientes = new Set<number>();
                const pendientes = [id];

                while (pendientes.length > 0) {
                    const actual = pendientes.pop()!;

                    for (const subcategoria of descendientes) {
                        if (
                            subcategoria.categoriaPadreId === actual &&
                            !idsDescendientes.has(subcategoria.id)
                        ) {
                            idsDescendientes.add(subcategoria.id);
                            pendientes.push(subcategoria.id);
                        }
                    }
                }

                if (idsDescendientes.has(datos.categoriaPadreId)) {
                    throw new HttpError(
                        400,
                        "No se puede establecer una subcategoría como categoría padre"
                    );
                }
            }
        }

        const { categoriaPadreId, ...datosCategoria } = datos;

        const categoriaActualizada = await prisma.categoria.update({
            where: { id },
            data: {
                ...datosCategoria,
                ...(categoriaPadreId !== undefined && {
                    categoriaPadre: categoriaPadreId === null
                        ? { disconnect: true }
                        : {
                            connect: {
                                id: categoriaPadreId
                            }
                        }
                })
            },
            include: {
                categoriaPadre: true,
                subcategorias: true,
                productos: true
            }
        });

        return categoriaActualizada;

    } catch (error) {
        if (error instanceof HttpError) throw error;
        throw new HttpError(500, "Error al actualizar la categoría");
    }
}


// Eliminar Categoría
async function eliminar(id: number) {
    try {
        const categoria = await prisma.categoria.findUnique({
            where: { id },
            select: {
                id: true,
                subcategorias: {
                    select: {
                        id: true
                    }
                },
                productos: {
                    select: {
                        id: true
                    }
                }
            }
        });

        if (!categoria) {
            throw new HttpError(404, "Categoría no encontrada");
        }

        if (
            categoria.subcategorias.length > 0 ||
            categoria.productos.length > 0
        ) {
            throw new HttpError(
                409,
                "No se puede eliminar una categoría que tiene subcategorías o productos asociados"
            );
        }

        const resultado = await prisma.categoria.delete({
            where: { id }
        });

        return {
            mensaje: "Categoría eliminada correctamente"
        };

    } catch (error) {
        if (error instanceof HttpError) throw error;

        if (error instanceof Prisma.PrismaClientKnownRequestError) {
            if (
                error.code === 'P2003' ||
                error.code === 'P2014'
            ) {
                throw new HttpError(
                    409,
                    "No se puede eliminar la categoría porque tiene registros relacionados"
                );
            }
        }

        throw new HttpError(500, "Error al eliminar la categoría");
    }
}


export {
    listar,
    obtener,
    obtenerPorNombre,
    obtenerSubcategorias,
    obtenerPrincipales,
    crear,
    actualizar,
    eliminar
};
