import express from 'express';
import * as ctrl from '../controllers/clientes.controller.js';
import {
  validarCliente,
  obtenerIDValidator,
  obtenerCuilCuitValidator,
  obtenerDNIValidator,
  obtenerEmailValidator
} from '../validators/clientes.validator.js';
const router = express.Router();

// Ruta general
router.get('/', ctrl.listar);

router.get('/cuit/:cuilCuit', obtenerCuilCuitValidator, ctrl.obtenerCuit);
router.get('/dni/:DNI', obtenerDNIValidator, ctrl.obtenerDNI);
router.get('/email/:email', obtenerEmailValidator, ctrl.obtenerEMAIL);
router.get('/:id/relaciones', obtenerIDValidator, ctrl.obtenerRelaciones);
router.get('/:id/eliminados', obtenerIDValidator, ctrl.obtenerEliminados);


router.get('/:id', obtenerIDValidator, ctrl.obtener);
router.post('/', validarCliente, ctrl.crear);
router.put('/:id', obtenerIDValidator, validarCliente, ctrl.actualizar);

// Ruta de soft delete
router.delete('/:id', obtenerIDValidator, ctrl.eliminar);
// Ruta de restaurar cliente
router.patch('/:id/restaurar', obtenerIDValidator, ctrl.restaurar);

export default router;