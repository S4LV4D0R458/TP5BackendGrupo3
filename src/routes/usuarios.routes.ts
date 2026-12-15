import express from 'express'
import usuariosControllers from '../controllers/usuarios.controller.js';
import { verificarAdmin, verificarToken, verificarDueno } from '../helper/auth.js';
const router = express.Router();


// Sólo el administrador consulta el listado de usuarios -- Ruta privada/oculta
router.get('/', verificarToken, verificarAdmin, usuariosControllers.consultar)

// Ruta pública
router.post('/register', usuariosControllers.register);
router.post('/login', usuariosControllers.login);

// Consulta de detalle del usuario y eliminación apto para el admin
router.route("/:id")
  .get(verificarToken, verificarAdmin ,usuariosControllers.consultarDetalle)

  .put(verificarToken, verificarAdmin, usuariosControllers.actualizar)

  // PATCH: Voluntad del usuario para modificar sus datos y no tiene autorización de modificar otros datos
  .patch(verificarToken, verificarDueno, usuariosControllers.actualizarParcial)
  .delete(verificarToken, verificarAdmin, usuariosControllers.eliminar)


export default router