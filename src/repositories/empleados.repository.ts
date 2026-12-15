
import { prisma } from '../config/prisma.js';
import { Prisma, Role } from '../generated/prisma/client.js';
import { HttpError } from '../utils/http.js';
import bcrypt from 'bcrypt';

// Datos para crear un empleado.
interface DatosEmpleado {
    nombre: string;
    apellido: string;
    cargo: string;
    email: string;
    password: string;
    telefono: string;
    DNI: string;
    direccion: string;
    provincia: string;
    salario?: number | string;
    edad: number;
    cuil: string;
    fecha_ingreso: Date | string;
    activo?: boolean;
}

// Datos para actualizar un empleado.
type DatosActualizarEmpleado = Partial<Omit<DatosEmpleado, 'password'>>;

// Listar todos los empleados no eliminados.
async function listar() {
    try {
        const empleados = await prisma.empleado.findMany({
            where: {
                deletedAt: null
            },
            orderBy: {
                createdAt: 'desc'
            }
        });

        return empleados;

    } catch (error) {
        if (error instanceof HttpError) throw error;

        throw new HttpError(
            500,
            "Error al cargar los empleados"
        );
    }
}

// Obtener un empleado por ID.
async function obtener(id: number) {
    try {
        const empleado = await prisma.empleado.findFirst({
            where: {
                id,
                deletedAt: null
            },
            include: {
                usuario: {
                    select: {
                        id: true,
                        nombre: true,
                        apellido: true,
                        email: true,
                        rol: true,
                        activo: true
                    }
                },
                pedidos: true,
                ventas: true
            }
        });

        if (!empleado) {
            throw new HttpError(404, "Empleado no encontrado");
        }

        return empleado;

    } catch (error) {
        if (error instanceof HttpError) throw error;

        throw new HttpError(
            500,
            "Error al obtener el empleado"
        );
    }
}

// Obtener empleados por nombre.
async function obtenerPorNombre(nombre: string) {
    try {
        const empleados = await prisma.empleado.findMany({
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

        return empleados;

    } catch (error) {
        if (error instanceof HttpError) throw error;

        throw new HttpError(
            500,
            "Error al obtener los empleados por nombre"
        );
    }
}

// Obtener empleados por apellido.
async function obtenerPorApellido(apellido: string) {
    try {
        const empleados = await prisma.empleado.findMany({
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

        return empleados;

    } catch (error) {
        if (error instanceof HttpError) throw error;

        throw new HttpError(
            500,
            "Error al obtener los empleados por apellido"
        );
    }
}

// Obtener empleados por cargo.
async function obtenerPorCargo(cargo: string) {
    try {
        const empleados = await prisma.empleado.findMany({
            where: {
                cargo: {
                    contains: cargo
                },
                deletedAt: null
            },
            orderBy: {
                apellido: 'asc'
            }
        });

        return empleados;

    } catch (error) {
        if (error instanceof HttpError) throw error;

        throw new HttpError(
            500,
            "Error al obtener los empleados por cargo"
        );
    }
}

// Obtener empleados eliminados lógicamente.
async function obtenerEliminados() {
    try {
        const empleados = await prisma.empleado.findMany({
            where: {
                deletedAt: {
                    not: null
                }
            },
            orderBy: {
                deletedAt: 'desc'
            }
        });

        return empleados;

    } catch (error) {
        if (error instanceof HttpError) throw error;

        throw new HttpError(
            500,
            "Error al obtener los empleados eliminados"
        );
    }
}

// Obtener pedidos asociados a un empleado.
async function obtenerPedidos(id: number) {
    try {
        const empleado = await prisma.empleado.findFirst({
            where: {
                id,
                deletedAt: null
            },
            include: {
                pedidos: true
            }
        });

        if (!empleado) {
            throw new HttpError(404, "Empleado no encontrado");
        }

        return empleado.pedidos;

    } catch (error) {
        if (error instanceof HttpError) throw error;

        throw new HttpError(
            500,
            "Error al obtener los pedidos del empleado"
        );
    }
}

// Obtener ventas asociadas a un empleado.
async function obtenerVentas(id: number) {
    try {
        const empleado = await prisma.empleado.findFirst({
            where: {
                id,
                deletedAt: null
            },
            include: {
                ventas: true
            }
        });

        if (!empleado) {
            throw new HttpError(404, "Empleado no encontrado");
        }

        return empleado.ventas;

    } catch (error) {
        if (error instanceof HttpError) throw error;

        throw new HttpError(
            500,
            "Error al obtener las ventas del empleado"
        );
    }
}

// Crear un empleado.
async function crear(datos: DatosEmpleado) {
    try {
        const passwordHash = await bcrypt.hash(datos.password, 10);
        const usuario = await prisma.usuario.create({
            data: {
                nombre: datos.nombre,
                apellido: datos.apellido,
                email: datos.email,
                password: passwordHash,
                rol: Role.EMPLEADO_DISTRIBUIDORA,
                activo: datos.activo ?? true,

                empleado: {
                    create: {
                        nombre: datos.nombre,
                        apellido: datos.apellido,
                        cargo: datos.cargo,
                        email: datos.email,
                        telefono: datos.telefono,
                        DNI: datos.DNI,
                        direccion: datos.direccion,
                        provincia: datos.provincia,
                        salario: datos.salario ?? 0,
                        edad: datos.edad,
                        cuil: datos.cuil,
                        fechaIngreso: new Date(datos.fecha_ingreso),
                        activo: datos.activo ?? true
                    }
                }
            },
            include: {
                empleado: true
            }
        });

        if (!usuario.empleado) {
            throw new HttpError(500, "No se pudo asociar el empleado al usuario");
        }

        return usuario.empleado.id;

    } catch (error) {
        if (error instanceof HttpError) throw error;

        if (error instanceof Prisma.PrismaClientKnownRequestError) {
            if (error.code === 'P2002') {
                throw new HttpError(
                    409,
                    "Ya existe un empleado con los datos únicos indicados"
                );
            }
        }

        throw new HttpError(
            500,
            "Error al registrar el empleado"
        );
    }
}

// Actualizar un empleado.
async function actualizar(
    id: number,
    datos: DatosActualizarEmpleado
) {
    try {
        const empleado = await prisma.empleado.findFirst({
            where: {
                id,
                deletedAt: null
            }
        });

        if (!empleado) {
            throw new HttpError(404, "Empleado no encontrado");
        }

        const {
            fecha_ingreso,
            email,
            ...datosRestantes
        } = datos;

        const empleadoActualizado = await prisma.empleado.update({
            where: { id },
            data: {
                ...datosRestantes,
                ...(email !== undefined && {
                    email,
                    usuario: {
                        update: { email }
                    }
                }),
                ...(fecha_ingreso !== undefined && {
                    fechaIngreso: new Date(fecha_ingreso)
                })
            }
        });

        return empleadoActualizado;

    } catch (error) {
        if (error instanceof HttpError) throw error;

        if (error instanceof Prisma.PrismaClientKnownRequestError) {
            if (error.code === 'P2002') {
                throw new HttpError(
                    409,
                    "Ya existe un empleado con los datos únicos indicados"
                );
            }
        }

        throw new HttpError(
            500,
            "No se pudo actualizar el empleado"
        );
    }
}

// Eliminar un empleado (Soft Delete).
async function eliminar(id: number) {
    try {
        const empleado = await prisma.empleado.findFirst({
            where: {
                id,
                deletedAt: null
            }
        });

        if (!empleado) {
            throw new HttpError(404, "Empleado no encontrado");
        }

        await prisma.empleado.update({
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
            "No se pudo eliminar el empleado"
        );
    }
}

// Restaurar un empleado eliminado.
async function restaurar(id: number) {
    try {
        const empleado = await prisma.empleado.findFirst({
            where: {
                id,
                deletedAt: {
                    not: null
                }
            }
        });

        if (!empleado) {
            throw new HttpError(
                404,
                "Empleado eliminado no encontrado"
            );
        }

        const empleadoRestaurado = await prisma.empleado.update({
            where: { id },
            data: {
                deletedAt: null,
                activo: true
            }
        });

        return empleadoRestaurado;

    } catch (error) {
        if (error instanceof HttpError) throw error;

        throw new HttpError(
            500,
            "No se pudo restaurar el empleado"
        );
    }
}

export {
    listar,
    obtener,
    obtenerPorNombre,
    obtenerPorApellido,
    obtenerPorCargo,
    obtenerEliminados,
    obtenerPedidos,
    obtenerVentas,
    crear,
    actualizar,
    eliminar,
    restaurar
};
