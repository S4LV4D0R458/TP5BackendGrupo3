import { prisma } from '../config/prisma.js';
import { Prisma } from '../generated/prisma/client.js';
import { HttpError } from '../utils/http.js';

interface DatosFactura {
    tipoComprobante: string;
    puntoVenta: number;
    numeroComprobante: string;
    fechaEmision: Date;
    CAE: string;
    vencimientoCAE: Date;
    ventaId: number;
}

type DatosActualizarFactura = Omit<DatosFactura, 'CAE' | 'vencimientoCAE'>;

// ##########################################
// Función para simplificar los errores en algunas funciones
// ##########################################

function manejarErrorPrisma(error: unknown): never {

  if (error instanceof Prisma.PrismaClientKnownRequestError) {
    switch (error.code) {
      case 'P2025':
        throw new HttpError(404, 'Factura o venta relacionada no encontrada');

      case 'P2002':
        throw new HttpError(409, 'El número de comprobante, CAE o venta ya está registrado');

      case 'P2003':
      case 'P2014':
        throw new HttpError(409, 'No se puede procesar la factura debido a una relación existente');
    }
  }

  throw new HttpError(500, 'Error al procesar la factura');
}

// ##########################################
// Listar todas las facturas
// ##########################################
async function listar() {
    try {
        const factura = await prisma.factura.findMany({
            select: {
                id: true,
                tipoComprobante: true,
                puntoVenta: true,
                numeroComprobante: true,
                fechaEmision: true,
                CAE: true,
                vencimientoCAE: true,
                ventaId: true,
                createdAt: true,
                updatedAt: true,
                venta: true
            },
            orderBy: {
                fechaEmision: 'desc'
            }
        });

        return factura;
    } catch (error) {
        if (error instanceof HttpError) throw error;
        throw new HttpError(500, "Error al cargar las facturas");
    }
}

// ##########################################
// Obtener una sola factura mediante ID
// ##########################################

async function obtener(id:number) {
  try {
    const factura = await prisma.factura.findUnique({
      where: {id},
      select: {
        id: true,
        tipoComprobante: true,
        puntoVenta: true,
        numeroComprobante: true,
        fechaEmision: true,
        CAE: true,
        vencimientoCAE: true,
        ventaId: true,
        createdAt: true,
        updatedAt: true,
        venta: true
      }
    });

    if (!factura) throw new HttpError(400, "Factura no encontrada");

    return factura;
  } catch (error) {
    if (error instanceof HttpError) throw error;
    manejarErrorPrisma(error);
  }
}


// ##########################################
// Busca una factura por número de comprobante
// ##########################################

async function obtenerPorNumero(numeroComprobante: string) {
  try {
    const factura = await prisma.factura.findUnique({
      where: { numeroComprobante }
    });

    if (!factura) {
      throw new HttpError(404, 'Factura no encontrada');
    }

    return factura;
  } catch (error) {
    if (error instanceof HttpError) throw error;
    manejarErrorPrisma(error);
  }
}
// ##########################################
// Busca la factura asociada a una venta
// ##########################################

async function obtenerPorVenta(ventaId: number) {
  try {
    const factura = await prisma.factura.findUnique({
      where: { ventaId }
    });

    if (!factura) {
      throw new HttpError(404, 'No existe una factura asociada a esta venta');
    }

    return factura;
  } catch (error) {
    if (error instanceof HttpError) throw error;
    manejarErrorPrisma(error);
  }
}

// ##########################################
// Crear una factura con su respectiva venta asociada
// ##########################################
async function crear(datos: DatosFactura) {
  try {
    const factura = await prisma.factura.create({
      data: {
        tipoComprobante: datos.tipoComprobante,
        puntoVenta: datos.puntoVenta,
        numeroComprobante: datos.numeroComprobante,
        fechaEmision: datos.fechaEmision,
        CAE: datos.CAE,
        vencimientoCAE: datos.vencimientoCAE,
        venta: {
          connect: {
            id: datos.ventaId
          }
        }
      },
      select: {
        id: true
      }
    });
    return factura.id;
  } catch (error) {
    if  (error instanceof HttpError) throw error;
    manejarErrorPrisma(error)
  }
}


// ##########################################
// Actualiza los datos de una factura (sin CAE)
// ##########################################

async function actualizar(id: number, datos: DatosActualizarFactura) {
    try {
        const factura = await prisma.factura.findUnique({
            where: { id }
        });

        // Condición si la factura ya se registró mediante ARCA
        // No es posible actualizar una factura realizada por CAE porque no se permite modificar el dato fiscal
        if (!factura) throw new HttpError(404, "Factura no encontrada");
        if (factura.CAE) throw new HttpError(409, "No se puede modificar una factura autorizada por ARCA");

        const { ventaId, ...datosFactura } = datos;

        const facturita = await prisma.factura.update({
            where: { id },
            data: {
                ...datosFactura,
                venta: {
                    connect: { id: ventaId }
                }
            }
        });

        return facturita;
    } catch (error) {
        if (error instanceof HttpError) throw error;
        manejarErrorPrisma(error);
    }
}

// ##########################################
// Elimina una factura (sin CAE)
// ##########################################
async function eliminar(id: number) {
    try {
        const factura = await prisma.factura.findUnique({
            where: { id }
        });

        if (!factura) throw new HttpError(404, "Factura no encontrada");

        if (factura.CAE) {
            throw new HttpError(
                409,
                "No se puede eliminar una factura autorizada"
            );
        }

        await prisma.factura.delete({
            where: { id }
        });

    } catch (error) {
        if (error instanceof HttpError) throw error;
        throw new HttpError(500, "No se pudo eliminar esta factura");
    }
}

export {
  listar,
  obtener,
  obtenerPorNumero,
  obtenerPorVenta,
  crear,
  actualizar,
  eliminar
};

/* 


// Busca una factura por número de comprobante.
async function obtenerPorNumero(numeroComprobante: string) {
  try {
    const factura = await prisma.factura.findUnique({
      where: { numeroComprobante }
    });

    if (!factura) {
      throw new HttpError(404, 'Factura no encontrada');
    }

    return factura;
  } catch (error) {
    if (error instanceof HttpError) throw error;
    manejarErrorPrisma(error);
  }
}

// Busca la factura asociada a una venta.
async function obtenerPorVenta(ventaId: number) {
  try {
    const factura = await prisma.factura.findUnique({
      where: { ventaId }
    });

    if (!factura) {
      throw new HttpError(404, 'No existe una factura asociada a esta venta');
    }

    return factura;
  } catch (error) {
    if (error instanceof HttpError) throw error;
    manejarErrorPrisma(error);
  }
}

// Inserta una factura y devuelve su ID.
async function crear(datos: DatosFactura) {
  try {
    const factura = await prisma.factura.create({
      data: {
        tipoComprobante: datos.tipoComprobante,
        puntoVenta: datos.puntoVenta,
        numeroComprobante: datos.numeroComprobante,
        fechaEmision: datos.fechaEmision,
        CAE: datos.CAE,
        vencimientoCAE: datos.vencimientoCAE,
        venta: {
          connect: {
            id: datos.ventaId
          }
        }
      },
      select: {
        id: true
      }
    });

    return factura.id;
  } catch (e) {
    manejarErrorPrisma(e);
  }
}

// Actualiza los datos de una factura.
async function actualizar(id: number, datos: DatosFactura) {
  try {
    return await prisma.factura.update({
      where: { id },
      data: {
        tipoComprobante: datos.tipoComprobante,
        puntoVenta: datos.puntoVenta,
        numeroComprobante: datos.numeroComprobante,
        fechaEmision: datos.fechaEmision,
        CAE: datos.CAE,
        vencimientoCAE: datos.vencimientoCAE,
        venta: {
          connect: {
            id: datos.ventaId
          }
        }
      }
    });
  } catch (e) {
    manejarErrorPrisma(e);
  }
}

// Elimina una factura.
async function eliminar(id: number) {
  try {
    await prisma.factura.delete({
      where: { id }
    });
  } catch (e) {
    manejarErrorPrisma(e);
  }
}

export {
  listar,
  obtener,
  obtenerPorNumero,
  obtenerPorVenta,
  crear,
  actualizar,
  eliminar
};
*/