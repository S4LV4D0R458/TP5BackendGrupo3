import express from 'express';
import ctrl from '../controllers/categorias.controller.js';

import {
    createCategoriaValidator,
    updateCategoriaValidator,
    obtenerIDCategoriaValidator,
    obtenerPorNombreValidator,
    obtenerPrincipalesValidator,
    obtenerSubcategoriasValidator
} from '../validators/categorias.validator.js';


const router = express.Router();


// Listar todas las categorías.
router.get(
    '/',
    ctrl.listar
);


// Obtener categorías principales.
router.get(
    '/principales',
    obtenerPrincipalesValidator,
    ctrl.obtenerPrincipales
);


// Obtener categoría por nombre.
router.get(
    '/nombre/:nombre',
    obtenerPorNombreValidator,
    ctrl.obtenerPorNombre
);


// Obtener subcategorías de una categoría.
router.get(
    '/:id/subcategorias',
    obtenerSubcategoriasValidator,
    ctrl.obtenerSubcategorias
);


// Obtener categoría por ID.
router.get(
    '/:id',
    obtenerIDCategoriaValidator,
    ctrl.obtener
);


// Crear una categoría.
router.post(
    '/',
    createCategoriaValidator,
    ctrl.crear
);


// Actualizar una categoría.
router.put(
    '/:id',
    obtenerIDCategoriaValidator,
    updateCategoriaValidator,
    ctrl.actualizar
);


// Eliminar una categoría.
router.delete(
    '/:id',
    obtenerIDCategoriaValidator,
    ctrl.eliminar
);


export default router;
