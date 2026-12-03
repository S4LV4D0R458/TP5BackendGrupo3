import type { Prisma } from '../generated/prisma/client.js';
import { prisma } from '../config/prisma.js';
import { HttpError } from '../utils/http.js';

interface DatosImpuesto {
  nombre: string;
  codigo: string;
  porcentaje: number;
  descripcion?: string;
}

interface ActualizarImpuesto {
  nombre?: string;
  codigo?: string;
  porcentaje?: number;
  descripcion?: string;
  activo?: boolean;
}

// Convierte Decimal al formato de salida de la API.
const convertirImpuesto = (impuesto: {
  id: number;
  nombre: string;
  codigo: string;
  porcentaje: Prisma.Decimal;
  descripción: string | null;
  activo: boolean;
  createdAt: Date;
  updatedAt: Date;
}) => ({
  id: impuesto.id,
  nombre: impuesto.nombre,
  codigo: impuesto.codigo,
  porcentaje: Number(impuesto.porcentaje),
  descripcion: impuesto.descripción,
  activo: impuesto.activo,
  createdAt: impuesto.createdAt,
  updatedAt: impuesto.updatedAt
});

// Valida los datos del impuesto.
const validarPorcentaje = (porcentaje: number): void => {
  if (!Number.isFinite(porcentaje) || porcentaje < 0 || porcentaje > 100) {
    throw new HttpError(400, 'El porcentaje debe estar entre 0 y 100');
  }
};

// Lista todos los impuestos.
async function listar() {
  const impuestos = await prisma.impuesto.findMany({
    orderBy: {
      nombre: 'asc'
    }
  });

  return impuestos.map(convertirImpuesto);
}

// Lista solamente los impuestos activos.
async function listarActivos() {
  const impuestos = await prisma.impuesto.findMany({
    where: {
      activo: true
    },
    orderBy: {
      porcentaje: 'asc'
    }
  });

  return impuestos.map(convertirImpuesto);
}

// Recibir un impuesto por ID
async function obtener(id: number) {
  const impuesto = await prisma.impuesto.findUnique({
    where: { id }
  });

  return impuesto ? convertirImpuesto(impuesto) : undefined;
}

// Obtiene un impuesto mediante su código.
async function obtenerPorCodigo(codigo: string) {
  const impuesto = await prisma.impuesto.findUnique({
    where: { codigo }
  });

  return impuesto ? convertirImpuesto(impuesto) : undefined;
}

// Crea un nuevo impuesto.
async function crear({
  nombre,
  codigo,
  porcentaje,
  descripcion
}: DatosImpuesto): Promise<void> {
  validarPorcentaje(porcentaje);

  const existente = await prisma.impuesto.findUnique({
    where: { codigo }
  });

  if (existente) {
    throw new HttpError(409, 'Ya existe un impuesto con ese código');
  }

  await prisma.impuesto.create({
    data: {
      nombre,
      codigo,
      porcentaje,
      descripción: descripcion ?? null
    }
  });
}

// Actualiza un impuesto existente.
async function actualizar(
  id: number,
  datos: ActualizarImpuesto
): Promise<void> {
  const impuesto = await prisma.impuesto.findUnique({
    where: { id }
  });

  if (!impuesto) {
    throw new HttpError(404, 'Impuesto no encontrado');
  }

  if (datos.porcentaje !== undefined) {
    validarPorcentaje(datos.porcentaje);
  }

  if (datos.codigo !== undefined && datos.codigo !== impuesto.codigo) {
    const existente = await prisma.impuesto.findUnique({
      where: { codigo: datos.codigo }
    });

    if (existente) {
      throw new HttpError(409, 'Ya existe un impuesto con ese código');
    }
  }

  await prisma.impuesto.update({
    where: { id },
    data: {
      ...(datos.nombre !== undefined && { nombre: datos.nombre }),
      ...(datos.codigo !== undefined && { codigo: datos.codigo }),
      ...(datos.porcentaje !== undefined && {
        porcentaje: datos.porcentaje
      }),
      ...(datos.descripcion !== undefined && {
        descripción: datos.descripcion
      }),
      ...(datos.activo !== undefined && { activo: datos.activo })
    }
  });
}

// Desactiva un impuesto sin eliminarlo.
async function desactivar(id: number): Promise<void> {
  const impuesto = await prisma.impuesto.findUnique({
    where: { id }
  });

  if (!impuesto) {
    throw new HttpError(404, 'Impuesto no encontrado');
  }

  await prisma.impuesto.update({
    where: { id },
    data: { activo: false }
  });
}

// Elimina un impuesto si ningún producto lo utiliza.
async function eliminar(id: number): Promise<void> {
  const impuesto = await prisma.impuesto.findUnique({
    where: { id },
    select: {
      id: true,
      productos: {
        select: { id: true },
        take: 1
      }
    }
  });

  if (!impuesto) {
    throw new HttpError(404, 'Impuesto no encontrado');
  }

  if (impuesto.productos.length > 0) {
    throw new HttpError(
      400,
      'No se puede eliminar el impuesto porque está asociado a productos'
    );
  }

  await prisma.impuesto.delete({
    where: { id }
  });
}

export {
  listar,
  listarActivos,
  obtener,
  obtenerPorCodigo,
  crear,
  actualizar,
  desactivar,
  eliminar
};
