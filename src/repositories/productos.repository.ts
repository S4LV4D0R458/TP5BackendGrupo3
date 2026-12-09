
import { Prisma } from '../generated/prisma/client.js';
import { prisma } from '../config/prisma.js';
import { HttpError } from '../utils/http.js';

interface FiltrosProducto {
  categoria_id?: number;
  proveedor_id?: number;
  marca_id?: number;
  unidad_medida_id?: number;
  impuesto_id?: number;
  precio_min?: number;
  precio_max?: number;
  activo?: boolean;
  q?: unknown;
}

export interface DatosProducto {
  codigo: string;
  nombre: string;
  descripcion?: string | null;
  precio: number;
  peso?: number | null;
  stockMinimo?: number;
  stock?: number;
  categoria_id: number;
  proveedor_id: number;
  marca_id: number;
  unidad_medida_id: number;
  impuesto_id: number;
  imagen?: string | null;
  activo?: boolean;
}

const incluirRelaciones = {
  proveedor: {
    select: { id: true, nombre: true },
  },
  categoria: {
    select: { id: true, nombre: true },
  },
  marca: {
    select: { id: true, nombre: true },
  },
  unidadMedida: {
    select: { id: true, nombre: true },
  },
  impuesto: {
    select: { id: true, nombre: true },
  },
} satisfies Prisma.ProductoInclude;

type ProductoConRelaciones = Prisma.ProductoGetPayload<{
  include: typeof incluirRelaciones;
}>;


// Centraliza la traducción de errores de Prisma a respuestas HTTP.
async function conManejoDeErrores<T>(
  operacion: () => Promise<T>,
): Promise<T> {
  try {
    return await operacion();
  } catch (error) {
    if (error instanceof HttpError) throw error;

    if (error instanceof Prisma.PrismaClientKnownRequestError) {
      if (error.code === 'P2025') {
        throw new HttpError(
          404,
          'No se encontró el producto o un registro relacionado',
        );
      }

      if (error.code === 'P2002') {
        throw new HttpError(
          409,
          'Ya existe un producto con ese código u otro dato único',
        );
      }

      if (error.code === 'P2003') {
        throw new HttpError(
          400,
          'Referencia inválida: alguna de las relaciones no existe',
        );
      }
    }

    throw error;
  }
}


// Convierte los Decimal y presenta las relaciones con nombres descriptivos.
function presentarProducto(producto: ProductoConRelaciones) {
  return {
    id: producto.id,
    codigo: producto.codigo,
    nombre: producto.nombre,
    descripcion: producto.descripcion,
    precio: Number(producto.precio),
    peso: producto.peso !== null ? Number(producto.peso) : null,
    stock_minimo: producto.stockMinimo,
    stock: producto.stock,
    imagen: producto.imagen,
    activo: producto.activo,

    categoria_id: producto.categoria.id,
    categoria: producto.categoria.nombre,

    proveedor_id: producto.proveedor.id,
    proveedor: producto.proveedor.nombre,

    marca_id: producto.marca.id,
    marca: producto.marca.nombre,

    unidad_medida_id: producto.unidadMedida.id,
    unidad_medida: producto.unidadMedida.nombre,

    impuesto_id: producto.impuesto.id,
    impuesto: producto.impuesto.nombre,

    created_at: producto.createdAt,
    updated_at: producto.updatedAt,
  };
}


// Campos seleccionados para operaciones que no necesitan relaciones.
const seleccionarProducto = {
  id: true,
  codigo: true,
  nombre: true,
  descripcion: true,
  precio: true,
  peso: true,
  stockMinimo: true,
  stock: true,
  categoriaId: true,
  proveedorId: true,
  marcaId: true,
  unidadmedidaId: true,
  impuestoId: true,
  imagen: true,
  activo: true,
  createdAt: true,
  updatedAt: true,
} satisfies Prisma.ProductoSelect;


// Lista productos aplicando filtros opcionales.
async function listar({
  categoria_id,
  proveedor_id,
  marca_id,
  unidad_medida_id,
  impuesto_id,
  precio_min,
  precio_max,
  activo,
  q,
}: FiltrosProducto = {}) {
  return conManejoDeErrores(async () => {
    const productos = await prisma.producto.findMany({
      where: {
        ...(categoria_id !== undefined && { categoriaId: categoria_id }),
        ...(proveedor_id !== undefined && { proveedorId: proveedor_id }),
        ...(marca_id !== undefined && { marcaId: marca_id }),
        ...(unidad_medida_id !== undefined && {
          unidadmedidaId: unidad_medida_id,
        }),
        ...(impuesto_id !== undefined && { impuestoId: impuesto_id }),
        ...(activo !== undefined && { activo }),
        ...((precio_min !== undefined || precio_max !== undefined) && {
          precio: {
            ...(precio_min !== undefined && { gte: precio_min }),
            ...(precio_max !== undefined && { lte: precio_max }),
          },
        }),
        ...(typeof q === 'string' && q.trim() !== '' && {
          OR: [
            { nombre: { contains: q.trim() } },
            { codigo: { contains: q.trim() } },
          ],
        }),
      },
      include: incluirRelaciones,
      orderBy: { nombre: 'asc' },
    });

    return productos.map(presentarProducto);
  });
}


// Recupera un producto con todas sus relaciones.
async function obtener(id: number) {
  return conManejoDeErrores(async () => {
    const producto = await prisma.producto.findUnique({
      where: { id },
      include: incluirRelaciones,
    });

    if (!producto) throw new HttpError(404,"Producto no encontrado");
    return presentarProducto(producto);
  });
}


// Devuelve los productos cuyo stock es menor o igual al límite indicado.
async function stockBajo(limite: number) {
  return conManejoDeErrores(async () => {
    const productos = await prisma.producto.findMany({
      where: {
        stock: { lte: limite },
      },
      include: incluirRelaciones,
      orderBy: { stock: 'asc' },
    });

    return productos.map(presentarProducto);
  });
}


// Calcula cantidad de productos, precio promedio y valor del stock por categoría.
async function resumenPorCategoria() {
  return conManejoDeErrores(async () => {
    const categorias = await prisma.categoria.findMany({
      select: {
        id: true,
        nombre: true,
        productos: {
          select: {
            precio: true,
            stock: true,
          },
        },
      },
    });

    return categorias
      .map((categoria) => ({
        categoria_id: categoria.id,
        categoria: categoria.nombre,
        cantidad_productos: categoria.productos.length,

        precio_promedio:
          categoria.productos.length === 0
            ? 0
            : categoria.productos.reduce(
                (suma, producto) =>
                  suma + Number(producto.precio),
                0,
              ) / categoria.productos.length,

        valor_stock: categoria.productos.reduce(
          (suma, producto) =>
            suma + producto.stock * Number(producto.precio),
          0,
        ),
      }))
      .sort((a, b) => b.valor_stock - a.valor_stock);
  });
}


// Crea un producto con todas sus relaciones obligatorias.
async function crear(datos: DatosProducto) {
  return conManejoDeErrores(async () => {
    const producto = await prisma.producto.create({
      data: {
        codigo: datos.codigo,
        nombre: datos.nombre,
        descripcion: datos.descripcion ?? null,
        precio: datos.precio,
        peso: datos.peso ?? null,
        stockMinimo: datos.stockMinimo ?? 0,
        stock: datos.stock ?? 0,
        imagen: datos.imagen ?? null,
        activo: datos.activo ?? true,

        categoria: {
          connect: { id: datos.categoria_id },
        },
        proveedor: {
          connect: { id: datos.proveedor_id },
        },
        marca: {
          connect: { id: datos.marca_id },
        },
        unidadMedida: {
          connect: { id: datos.unidad_medida_id },
        },
        impuesto: {
          connect: { id: datos.impuesto_id },
        },
      },
      select: { id: true },
    });

    return producto.id;
  });
}


// Actualiza únicamente los campos y relaciones recibidos.
async function actualizar(
  id: number,
  datos: Partial<DatosProducto>,
) {
  return conManejoDeErrores(async () => {
    const producto: Prisma.ProductoUpdateInput = {
      ...(datos.codigo !== undefined && {
        codigo: datos.codigo,
      }),

      ...(datos.nombre !== undefined && {
        nombre: datos.nombre,
      }),

      ...(datos.descripcion !== undefined && {
        descripcion: datos.descripcion,
      }),

      ...(datos.precio !== undefined && {
        precio: datos.precio,
      }),

      ...(datos.peso !== undefined && {
        peso: datos.peso,
      }),

      ...(datos.stockMinimo !== undefined && {
        stockMinimo: datos.stockMinimo,
      }),

      ...(datos.stock !== undefined && {
        stock: datos.stock,
      }),

      ...(datos.imagen !== undefined && {
        imagen: datos.imagen,
      }),

      ...(datos.activo !== undefined && {
        activo: datos.activo,
      }),

      ...(datos.categoria_id !== undefined && {
        categoria: {
          connect: { id: datos.categoria_id },
        },
      }),

      ...(datos.proveedor_id !== undefined && {
        proveedor: {
          connect: { id: datos.proveedor_id },
        },
      }),

      ...(datos.marca_id !== undefined && {
        marca: {
          connect: { id: datos.marca_id },
        },
      }),

      ...(datos.unidad_medida_id !== undefined && {
        unidadMedida: {
          connect: { id: datos.unidad_medida_id },
        },
      }),

      ...(datos.impuesto_id !== undefined && {
        impuesto: {
          connect: { id: datos.impuesto_id },
        },
      }),
    };

    await prisma.producto.update({
      where: { id },
      data: producto,
      select: seleccionarProducto,
    });
  });
}


// Elimina el producto y traduce los errores de integridad referencial.
async function eliminar(id: number) {
  return conManejoDeErrores(async () => {
    await prisma.producto.delete({
      where: { id },
    });
  });
}


export {
  listar,
  obtener,
  stockBajo,
  resumenPorCategoria,
  crear,
  actualizar,
  eliminar,
};