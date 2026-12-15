import express from 'express';
import * as ctrl from '../controllers/companiasEnvio.controller.js';
import { validarCompaniaEnvio, obtenerIDValidator } from '../validators/companiasEnvio.validator.js'
import { verificarAdmin, verificarToken, verificarAdminSucursal, verificarRol } from '../helper/auth.js';

const router = express.Router();


router.get('/', verificarToken, verificarRol(verificarAdmin, verificarAdminSucursal), ctrl.listar);
router.get('/:id', verificarToken, verificarRol(verificarAdmin, verificarAdminSucursal), obtenerIDValidator, ctrl.obtener);
router.post('/', verificarToken, verificarRol(verificarAdmin, verificarAdminSucursal), validarCompaniaEnvio,  ctrl.crear);
router.put('/:id', verificarToken, verificarRol(verificarAdmin, verificarAdminSucursal), obtenerIDValidator, validarCompaniaEnvio, ctrl.actualizar);
router.delete('/:id', verificarToken, verificarAdmin, obtenerIDValidator, ctrl.eliminar);

export default router;