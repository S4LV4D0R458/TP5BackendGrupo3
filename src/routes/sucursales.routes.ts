import express from 'express';
import * as ctrl from '../controllers/sucursales.controller.js';
import { } from "../validators/sucursales.validator.js"

const router = express.Router();

router.get('/', listar);
router.get('/:id/completa', obtenerCompleta);
router.get('/:id/stocks', obtenerStocks);
router.get('/:id/inventarios', obtenerInventarios);
router.get('/:id/movimientos', obtenerMovimientos);
router.get('/:id', obtener);

router.post('/', crear);
router.put('/:id', actualizar);
router.delete('/:id', eliminar);

export default router;