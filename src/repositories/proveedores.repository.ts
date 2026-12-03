
import { prisma } from '../config/prisma.js';

// ===============================
// INTERFACES
// ===============================

interface FiltrosProveedor {
  ciudad?: unknown;
  q?: unknown;
}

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

// ===============================
// SELECT
// ===============================

const seleccionarProveedor = {
  id: true,
  nombre: true,
  contacto: true,
  telefono: true,
  email: true,
  direccion: true,
  ciudad: true,
  activo: true,
  cuit: true,
  provincia: true,
  pais: true,
  codigoPostal: true,
  notas: true,
  plazoEntrega: true,
  diasEntrega: true,
  condicionFiscal: true,
  createdAt: true,
  updatedAt: true
} as const;

// ===============================
// FUNCIONES AUXILIARES
// ===============================

// Calcula las estadísticas del proveedor.
function calcularEstadisticas(productos: {
  precio: unknown;
  stock: number;
}[]) {
  return {
    cantidad_productos: productos.length,
    valor_stock: productos.reduce(
      (suma, producto) =>
        suma + producto.stock * Number(producto.precio),
      0
    )
  };
}

// ===============================
// LISTAR
// ===============================

async function listar({ ciudad, q }: FiltrosProveedor = {}) {
  const proveedores = await prisma.proveedor.findMany({
    where: {
      deletedAt: null,

      ...(typeof ciudad === 'string' && ciudad.trim() !== ''
        ? { ciudad }
        : {}),

      ...(typeof q === 'string' && q.trim() !== ''
        ? {
            nombre: {
              contains: q.trim()
            }
          }
        : {})
    },

    select: {
      ...seleccionarProveedor,
      productos: {
        select: {
          precio: true,
          stock: true
        }
      }
    },

    orderBy: {
      nombre: 'asc'
    }
  });

  return proveedores.map(({ productos, ...proveedor }) => ({
    ...proveedor,
    ...calcularEstadisticas(productos)
  }));
}

// ===============================
// OBTENER POR ID
// ===============================

async function obtener(id: number) {
  const proveedor = await prisma.proveedor.findFirst({
    where: {
      id,
      deletedAt: null
    },

    select: {
      ...seleccionarProveedor,
      productos: {
        select: {
          precio: true,
          stock: true
        }
      }
    }
  });

  if (!proveedor) return null;

  const { productos, ...datos } = proveedor;

  return {
    ...datos,
    ...calcularEstadisticas(productos)
  };
}

// ===============================
// PRODUCTOS DE UN PROVEEDOR
// ===============================

async function productosDe(id: number) {
  return prisma.producto.findMany({
    where: {
      proveedorId: id,
      proveedor: {
        deletedAt: null
      }
    },

    select: {
      id: true,
      nombre: true,
      precio: true,
      stock: true,
      categoria: {
        select: {
          nombre: true
        }
      }
    },

    orderBy: {
      nombre: 'asc'
    }
  }).then((productos) =>
    productos.map(({ categoria, ...producto }) => ({
      ...producto,
      precio: Number(producto.precio),
      categoria: categoria?.nombre ?? null
    }))
  );
}

// ===============================
// CREAR
// ===============================

async function crear(datos: DatosProveedor) {
  const proveedor = await prisma.proveedor.create({
    data: {
      ...datos
    },

    select: {
      id: true
    }
  });

  return proveedor.id;
}

// ===============================
// ACTUALIZAR
// ===============================

async function actualizar(id: number, datos: Partial<DatosProveedor>) {
  await prisma.proveedor.updateMany({
    where: {
      id,
      deletedAt: null
    },

    data: {
      ...(datos.nombre !== undefined && { nombre: datos.nombre }),
      ...(datos.contacto !== undefined && { contacto: datos.contacto }),
      ...(datos.telefono !== undefined && { telefono: datos.telefono }),
      ...(datos.email !== undefined && { email: datos.email }),
      ...(datos.direccion !== undefined && { direccion: datos.direccion }),
      ...(datos.ciudad !== undefined && { ciudad: datos.ciudad }),
      ...(datos.activo !== undefined && { activo: datos.activo }),

      ...(datos.cuit !== undefined && { cuit: datos.cuit }),
      ...(datos.provincia !== undefined && { provincia: datos.provincia }),
      ...(datos.pais !== undefined && { pais: datos.pais }),
      ...(datos.codigoPostal !== undefined && {
        codigoPostal: datos.codigoPostal
      }),
      ...(datos.notas !== undefined && { notas: datos.notas }),
      ...(datos.plazoEntrega !== undefined && {
        plazoEntrega: datos.plazoEntrega
      }),
      ...(datos.diasEntrega !== undefined && {
        diasEntrega: datos.diasEntrega
      }),
      ...(datos.condicionFiscal !== undefined && {
        condicionFiscal: datos.condicionFiscal
      })
    }
  });

  return obtener(id);
}

// ===============================
// ELIMINAR (SOFT DELETE)
// ===============================

async function eliminar(id: number) {
  const resultado = await prisma.proveedor.updateMany({
    where: {
      id,
      deletedAt: null
    },

    data: {
      deletedAt: new Date(),
      activo: false
    }
  });

  return resultado.count > 0;
}

// ===============================
// EXPORTACIONES
// ===============================

export {
  listar,
  obtener,
  productosDe,
  crear,
  actualizar,
  eliminar
};
