
import { prisma } from '../config/prisma.js';
import {
    Prisma,
    Role
} from '../generated/prisma/client.js';
import { HttpError } from '../utils/http.js';

// Datos para crear un cliente.
interface DatosCliente {
    cuilCuit: string;
    nombre: string;
    apellido?: string | null;
    empresa?: string | null;
    telefono: string;
    email: string;
    password: string;
    direccion: string;
    ciudad: string;
    codigoPostal: string;
    DNI: string;
    razonSocial?: string | null;
    saldoCuentaCorriente?: number | string;
    limiteCredito?: number | string;
    provincia: string;
    pais: string;
    activo?: boolean;
}

// Datos para actualizar un cliente.
type DatosActualizarCliente = Partial<DatosCliente>;

// Listar todos los clientes no eliminados.
async function listar() {
    try {
        const clientes = await prisma.cliente.findMany({
            where: {
                deletedAt: null
            },
            orderBy: {
                createdAt: 'desc'
            }
        });

        return clientes;

    } catch (error) {
        if (error instanceof HttpError) throw error;

        throw new HttpError(
            500,
            "Error al cargar los clientes"
        );
    }
}

// Obtener un cliente por ID.
async function obtener(id: number) {
    try {
        const cliente = await prisma.cliente.findFirst({
            where: {
                id,
                deletedAt: null
            }
        });

        if (!cliente) {
            throw new HttpError(404, "Cliente no encontrado");
        }

        return cliente;

    } catch (error) {
        if (error instanceof HttpError) throw error;

        throw new HttpError(
            500,
            "Error al obtener el cliente"
        );
    }
}

// Obtener un cliente con todas sus relaciones.
async function obtenerRelaciones(id: number) {
    try {
        const cliente = await prisma.cliente.findFirst({
            where: {
                id,
                deletedAt: null
            },
            include: {
                usuario: true,
                pedidos: true,
                ventas: true,
                reembolso: true
            }
        });

        if (!cliente) {
            throw new HttpError(
                404,
                "No se encuentra el cliente relacionado con sus ventas, pedidos y reembolsos"
            );
        }

        return cliente;

    } catch (error) {
        if (error instanceof HttpError) throw error;

        throw new HttpError(
            500,
            "Error al buscar el cliente con sus relaciones"
        );
    }
}

// Obtener clientes por nombre.
async function obtenerPorNombre(nombre: string) {
    try {
        const clientes = await prisma.cliente.findMany({
            where: {
                nombre: {
                    contains: nombre
                },
                deletedAt: null
            },
            orderBy: {
                apellido: 'asc'
            }
        });

        return clientes;

    } catch (error) {
        if (error instanceof HttpError) throw error;

        throw new HttpError(
            500,
            "Error al obtener los clientes por nombre"
        );
    }
}

// Obtener clientes por apellido.
async function obtenerPorApellido(apellido: string) {
    try {
        const clientes = await prisma.cliente.findMany({
            where: {
                apellido: {
                    contains: apellido
                },
                deletedAt: null
            },
            orderBy: {
                nombre: 'asc'
            }
        });

        return clientes;

    } catch (error) {
        if (error instanceof HttpError) throw error;

        throw new HttpError(
            500,
            "Error al obtener los clientes por apellido"
        );
    }
}

// Obtener clientes por empresa.
async function obtenerPorEmpresa(empresa: string) {
    try {
        const clientes = await prisma.cliente.findMany({
            where: {
                empresa: {
                    contains: empresa
                },
                deletedAt: null
            },
            orderBy: {
                empresa: 'asc'
            }
        });

        return clientes;

    } catch (error) {
        if (error instanceof HttpError) throw error;

        throw new HttpError(
            500,
            "Error al obtener los clientes por empresa"
        );
    }
}

// Obtener un cliente por CUIL/CUIT.
async function obtenerPorCuilCuit(cuilCuit: string) {
    try {
        const cliente = await prisma.cliente.findFirst({
            where: {
                cuilCuit,
                deletedAt: null
            }
        });

        if (!cliente) {
            throw new HttpError(404, "Cliente no encontrado");
        }

        return cliente;

    } catch (error) {
        if (error instanceof HttpError) throw error;

        throw new HttpError(
            500,
            "Error al obtener el cliente por CUIL/CUIT"
        );
    }
}

// Obtener clientes por ciudad.
async function obtenerPorCiudad(ciudad: string) {
    try {
        const clientes = await prisma.cliente.findMany({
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

        return clientes;

    } catch (error) {
        if (error instanceof HttpError) throw error;

        throw new HttpError(
            500,
            "Error al obtener los clientes por ciudad"
        );
    }
}

// Obtener clientes por provincia.
async function obtenerPorProvincia(provincia: string) {
    try {
        const clientes = await prisma.cliente.findMany({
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

        return clientes;

    } catch (error) {
        if (error instanceof HttpError) throw error;

        throw new HttpError(
            500,
            "Error al obtener los clientes por provincia"
        );
    }
}

// Obtener clientes eliminados lógicamente.
async function obtenerEliminados() {
    try {
        const clientes = await prisma.cliente.findMany({
            where: {
                deletedAt: {
                    not: null
                }
            },
            orderBy: {
                deletedAt: 'desc'
            }
        });

        return clientes;

    } catch (error) {
        if (error instanceof HttpError) throw error;

        throw new HttpError(
            500,
            "Error al obtener los clientes eliminados"
        );
    }
}

// Crear un cliente.
async function crear(datos: DatosCliente) {
    try {
        const cliente = await prisma.usuario.create({
        data: {
            nombre: datos.nombre,
            apellido: datos.apellido ?? "",
            email: datos.email,
            password: datos.password,
            rol: Role.USER,

            cliente: {
                create: {
                    cuilCuit: datos.cuilCuit,
                    nombre: datos.nombre,
                    apellido: datos.apellido ?? null,
                    empresa: datos.empresa ?? null,
                    telefono: datos.telefono,
                    email: datos.email,
                    direccion: datos.direccion,
                    ciudad: datos.ciudad,
                    codigoPostal: datos.codigoPostal,
                    DNI: datos.DNI,
                    razonSocial: datos.razonSocial ?? null,
                    saldoCuentaCorriente:
                        datos.saldoCuentaCorriente ?? 0,
                    limiteCredito:
                        datos.limiteCredito ?? 0,
                    provincia: datos.provincia,
                    pais: datos.pais,
                    activo: datos.activo ?? true
                }
            }
        },
        include: {
            cliente: true
        }
    });

    return cliente.cliente!.id;

    } catch (error) {
        if (error instanceof HttpError) throw error;

        if (error instanceof Prisma.PrismaClientKnownRequestError) {
            if (error.code === 'P2002') {
                throw new HttpError(
                    409,
                    "Ya existe un usuario o cliente con los datos únicos indicados"
                );
            }
        }

        throw new HttpError(
            500,
            "Error al registrar el cliente"
        );
    }
}

// Actualizar un cliente.
async function actualizar(
    id: number,
    datos: DatosActualizarCliente
) {
    try {
        const cliente = await prisma.cliente.findFirst({
            where: {
                id,
                deletedAt: null
            }
        });

        if (!cliente) {
            throw new HttpError(404, "Cliente no encontrado");
        }

        const clienteActualizado = await prisma.cliente.update({
            where: { id },
            data: {
                ...datos
            }
        });

        return clienteActualizado;

    } catch (error) {
        if (error instanceof HttpError) throw error;

        if (error instanceof Prisma.PrismaClientKnownRequestError) {
            if (error.code === 'P2002') {
                throw new HttpError(
                    409,
                    "Ya existe un cliente con los datos únicos indicados (CUIL/CUIT, email, dirección o DNI)"
                );
            }
        }

        throw new HttpError(
            500,
            "No se pudo actualizar el cliente"
        );
    }
}

// Eliminar un cliente (Soft Delete).
async function eliminar(id: number) {
    try {
        const cliente = await prisma.cliente.findFirst({
            where: {
                id,
                deletedAt: null
            }
        });

        if (!cliente) {
            throw new HttpError(404, "Cliente no encontrado");
        }

        await prisma.cliente.update({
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
            "No se pudo eliminar el cliente"
        );
    }
}

// Restaurar un cliente eliminado.
async function restaurar(id: number) {
    try {
        const cliente = await prisma.cliente.findFirst({
            where: {
                id,
                deletedAt: {
                    not: null
                }
            }
        });

        if (!cliente) {
            throw new HttpError(
                404,
                "Cliente eliminado no encontrado"
            );
        }

        const clienteRestaurado = await prisma.cliente.update({
            where: { id },
            data: {
                deletedAt: null,
                activo: true
            }
        });

        return clienteRestaurado;

    } catch (error) {
        if (error instanceof HttpError) throw error;

        throw new HttpError(
            500,
            "No se pudo restaurar el cliente"
        );
    }
}

export {
    listar,
    obtener,
    obtenerRelaciones,
    obtenerPorNombre,
    obtenerPorApellido,
    obtenerPorEmpresa,
    obtenerPorCuilCuit,
    obtenerPorCiudad,
    obtenerPorProvincia,
    obtenerEliminados,
    crear,
    actualizar,
    eliminar,
    restaurar
};
