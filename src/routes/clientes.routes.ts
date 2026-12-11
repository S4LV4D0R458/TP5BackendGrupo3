import express from 'express';
import * as ctrl from '../controllers/clientes.controller.js';
import {
    createClienteValidator,
    updateClienteValidator,
    obtenerIDClienteValidator,
    obtenerPorNombreValidator,
    obtenerPorApellidoValidator,
    obtenerPorEmpresaValidator,
    obtenerPorCuilCuitValidator,
    obtenerPorCiudadValidator,
    obtenerPorProvinciaValidator
} from '../validators/clientes.validator.js';
const router = express.Router();

// GET: Listar todos los clientes.
router.get('/', ctrl.listar);

// GET: Listar clientes eliminados.
router.get('/eliminados', ctrl.obtenerEliminados);

// GET: Obtener clientes por nombre.
router.get('/nombre/:nombre', obtenerPorNombreValidator, ctrl.obtenerPorNombre );

// GET: Obtener clientes por apellido.
router.get('/apellido/:apellido', obtenerPorApellidoValidator, ctrl.obtenerPorApellido);

// GET: Obtener clientes por empresa.
router.get('/empresa/:empresa', obtenerPorEmpresaValidator, ctrl.obtenerPorEmpresa);

// GET: Obtener un cliente por CUIL/CUIT.
router.get('/cuil-cuit/:cuilCuit', obtenerPorCuilCuitValidator, ctrl.obtenerPorCuilCuit);

// GET: Obtener clientes por ciudad.
router.get('/ciudad/:ciudad', obtenerPorCiudadValidator, ctrl.obtenerPorCiudad);

// GET: Obtener clientes por provincia.
router.get('/provincia/:provincia', obtenerPorProvinciaValidator, ctrl.obtenerPorProvincia);

// GET: Obtener un cliente con sus pedidos, ventas y reembolsos.
router.get('/:id/relaciones', obtenerIDClienteValidator, ctrl.obtenerRelaciones);

// GET: Obtener un cliente por ID.
router.get('/:id', obtenerIDClienteValidator, ctrl.obtener);

// POST: Crear un cliente.
router.post('/', createClienteValidator, ctrl.crear);

// PATCH: Actualizar parcialmente un cliente.
router.patch('/:id', obtenerIDClienteValidator, updateClienteValidator, ctrl.actualizar);

// DELETE: Eliminar un cliente (Soft Delete).
router.delete('/:id', obtenerIDClienteValidator, ctrl.eliminar);

// PATCH: Restaurar un cliente eliminado.
router.patch('/:id/restaurar', obtenerIDClienteValidator, ctrl.restaurar);

export default router;