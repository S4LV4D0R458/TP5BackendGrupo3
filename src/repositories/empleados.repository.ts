import { prisma } from '../config/prisma.js';

// Interfaz para crear los datos de un empleado
interface DatosEmpleado {
  nombre: string;
  apellido: string;
  cargo: string;
  email: string;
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

// Interfaz para actualizar parcialmente los datos de un empleado
export interface DatosEmpleadoParcial {
  nombre?: string;
  apellido?: string;
  cargo?: string;
  email?: string;
  telefono?: string;
  DNI?: string;
  direccion?: string;
  provincia?: string;
  salario?: number | string;
  edad?: number;
  cuil?: string;
  fecha_ingreso?: Date | string;
  activo?: boolean;
}

// Selección de campos de empleado para las consultas
const seleccionEmpleado = {
  id: true,
  nombre: true,
  apellido: true,
  cargo: true,
  email: true,
  telefono: true,
  DNI: true,
  direccion: true,
  provincia: true,
  salario: true,
  edad: true,
  cuil: true,
  fechaIngreso: true,
  activo: true,
  createdAt: true,
  updatedAt: true,
} as const;

// Convierte los datos de un empleado a un formato adecuado para la API
function presentarEmpleado(empleado: {
  id: number;
  nombre: string;
  apellido: string;
  cargo: string;
  email: string;
  telefono: string;
  DNI: string;
  direccion: string;
  provincia: string;
  salario: { toString(): string };
  edad: number;
  cuil: string;
  fechaIngreso: Date;
  activo: boolean;
  createdAt: Date;
  updatedAt: Date;
}) {
  return {
    id: empleado.id,
    nombre: empleado.nombre,
    apellido: empleado.apellido,
    cargo: empleado.cargo,
    email: empleado.email,
    telefono: empleado.telefono,
    DNI: empleado.DNI,
    direccion: empleado.direccion,
    provincia: empleado.provincia,
    salario: empleado.salario.toString(),
    edad: empleado.edad,
    cuil: empleado.cuil,
    fecha_ingreso: empleado.fechaIngreso.toISOString().slice(0, 10),
    activo: empleado.activo,
    created_at: empleado.createdAt,
    updated_at: empleado.updatedAt,
  };
}

// Lista empleados activos y no eliminados
async function listar() {
  const empleados = await prisma.empleado.findMany({
    where: { deletedAt: null },
    select: seleccionEmpleado,
    orderBy: [{ apellido: 'asc', nombre: 'asc' }]
  });
  return empleados.map(presentarEmpleado);
}

// Busca un empleado por ID; devuelve undefined si no existe.
async function obtener(id: number) {
  const empleado = await prisma.empleado.findFirst({
    where: { id, deletedAt: null },
    select: seleccionEmpleado
  });

  return empleado ? presentarEmpleado(empleado) : undefined;
}

// Inserta un empleado y convierte la fecha de ingreso al tipo Date de Prisma.
async function crear(datos: DatosEmpleado) {
  const empleado = await prisma.empleado.create({
    data: {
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
    },
    select: { id: true }
  });

  return empleado.id;
}
// Reemplaza los datos del empleado y devuelve la representación pública.
async function actualizar(id: number, datos: DatosEmpleado) {
  const empleado = await prisma.empleado.update({
    where: { id, deletedAt: null },
    data: {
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
    },
    select: seleccionEmpleado
  });
  return presentarEmpleado(empleado);
}

// Construye data solo con propiedades recibidas para conservar los valores omitidos.
async function actualizarParcial(id: number, datos: DatosEmpleadoParcial) {
  const data: {
    nombre?: string;
    apellido?: string;
    cargo?: string;
    email?: string;
    telefono?: string;
    DNI?: string;
    direccion?: string;
    provincia?: string;
    salario?: number | string;
    edad?: number;
    cuil?: string;
    fechaIngreso?: Date;
    activo?: boolean;
  } = {};

  if (datos.nombre !== undefined) data.nombre = datos.nombre;
  if (datos.apellido !== undefined) data.apellido = datos.apellido;
  if (datos.cargo !== undefined) data.cargo = datos.cargo;
  if (datos.email !== undefined) data.email = datos.email;
  if (datos.telefono !== undefined) data.telefono = datos.telefono;
  if (datos.DNI !== undefined) data.DNI = datos.DNI;
  if (datos.direccion !== undefined) data.direccion = datos.direccion;
  if (datos.provincia !== undefined) data.provincia = datos.provincia;
  if (datos.salario !== undefined) data.salario = datos.salario;
  if (datos.edad !== undefined) data.edad = datos.edad;
  if (datos.cuil !== undefined) data.cuil = datos.cuil;
  if (datos.activo !== undefined) data.activo = datos.activo;

  if (datos.fecha_ingreso !== undefined) {
    data.fechaIngreso = new Date(datos.fecha_ingreso);
  }

  const empleado = await prisma.empleado.update({
    where: { id, deletedAt: null }, data, select: seleccionEmpleado,
  });

  return presentarEmpleado(empleado);
}

// Comprueba si el empleado tiene pedidos asociados
async function tienePedidos(id: number) {
  const cantidad = await prisma.pedido.count({
    where: { empleadoId: id },
  });
  return cantidad > 0;
}

// Verifica si un empleado tiene ventas asociadas; devuelve true o false
async function tieneVentas(id: number) {
  const cantidad = await prisma.pedido.count({
    where: { empleadoId: id },
  });
  return cantidad > 0;
}

// Elimina el empleado por ID; si tiene ventas asociadas, Prisma lanzará un error de integridad referencial
async function eliminar(id: number) {
  await prisma.empleado.delete({ where: { id } });
}

export { listar, obtener, crear, actualizar, actualizarParcial, tienePedidos, tieneVentas, eliminar};
