
import express from 'express';
import * as ctrl from '../controllers/marca.controller.js';
import {
    createMarcaValidator,
    updateMarcaValidator,
    obtenerIDMarcaValidator,
    obtenerPorNombreMarcaValidator
} from '../validators/marca.validator.js';
const router = express.Router();

// Listar todas las marcas
router.get('/', ctrl.listar);

// Obtener marcas que tengan productos asociados
router.get('/con-productos', ctrl.obtenerConProductos);

// Obtener una marca por nombre
router.get('/nombre/:nombre', obtenerPorNombreMarcaValidator, ctrl.obtenerPorNombre);

// Obtener una marca por ID
router.get('/:id', obtenerIDMarcaValidator, ctrl.obtener);

// Crear una marca
router.post('/', createMarcaValidator, ctrl.crear);

// Actualizar una marca
router.patch('/:id', obtenerIDMarcaValidator, updateMarcaValidator, ctrl.actualizar);

// Eliminar una marca
router.delete('/:id', obtenerIDMarcaValidator, ctrl.eliminar);

export default router;
