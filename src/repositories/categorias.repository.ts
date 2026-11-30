// Importar conexión_DB
import { prisma } from '../config/prisma.js';

// Interfaz para los datos de la categoría
interface DatosCategoria {
  nombre: string;
  descripcion: string;
  imagen: string;
  categoriaPadre?: number | null;
}

// Crear función listar para filtro de forma ascendente - GET 
async function listar() {
  return prisma.categoria.findMany({
    orderBy: { nombre: 'asc' },
  include: { categoriaPadre: true, subcategorias: true}
  });
}

// Crear filtro por ID - GET
async function obtener(id: number) {
  return prisma.categoria.findUnique({
    where: { id },
    include: { categoriaPadre: true, subcategorias: true, productos: true}
  });
}

// Crear una nueva categoria  - POST
async function crear({ nombre, descripcion, imagen, categoriaPadre }: DatosCategoria) {
  return prisma.categoria.create({
    data: {
      nombre,
      descripcion,
      imagen,
      categoriaPadreId: categoriaPadre ?? null,
    },
  });
}

// Función actualizar una categoria con su ID - PUT
async function actualizar(id: number, { nombre, descripcion, imagen, categoriaPadre }: DatosCategoria) {
  return prisma.categoria.update({
    where: { id },
    data: {
      nombre,
      descripcion,
      imagen,
      categoriaPadreId: categoriaPadre ?? null,
    }, include: {categoriaPadre: true, subcategorias: true}
  });
}

// Elimina categoría 
async function eliminar(id: number) {
  return prisma.categoria.delete({
    where: { id },
  });
}

// Exportación
export { listar, obtener, crear, actualizar, eliminar };