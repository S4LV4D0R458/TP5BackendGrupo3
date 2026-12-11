
import { Router } from 'express';
import * as DetallePedidoController from '../controllers/detallePedido.controller.js';
import {
    createDetallePedidoValidator,
    updateDetallePedidoValidator,
    obtenerIDDetallePedidoValidator,
    obtenerPorPedidoValidator,
    obtenerPorProductoValidator,
    eliminarPorPedidoValidator
} from '../validators/detallePedido.validator.js';
const router = Router();

// Listar todos los detalles de pedido.
router.get('/', DetallePedidoController.listar );

// Obtener detalles por ID de pedido.
router.get('/pedido/:pedidoId', obtenerPorPedidoValidator, DetallePedidoController.obtenerPorPedido);

// Obtener detalles de un pedido con todas sus relaciones.
router.get('/pedido/:pedidoId/relaciones', obtenerPorPedidoValidator, DetallePedidoController.obtenerPorPedidoRelaciones);

// Obtener detalles por ID de producto.
router.get('/producto/:productoId', obtenerPorProductoValidator, DetallePedidoController.obtenerPorProducto);

// Obtener un detalle con todas sus relaciones.
router.get('/:pedidoId/:productoId/relaciones', obtenerIDDetallePedidoValidator, DetallePedidoController.obtenerRelaciones);

// Obtener un detalle por clave primaria compuesta.
router.get('/:pedidoId/:productoId', obtenerIDDetallePedidoValidator, DetallePedidoController.obtener);

// Registrar un nuevo detalle de pedido.
router.post('/', createDetallePedidoValidator, DetallePedidoController.crear);

// Actualizar un detalle de pedido.
router.patch('/:pedidoId/:productoId', obtenerIDDetallePedidoValidator, updateDetallePedidoValidator, DetallePedidoController.actualizar);

// Eliminar todos los detalles de un pedido.
router.delete('/pedido/:pedidoId', eliminarPorPedidoValidator, DetallePedidoController.eliminarPorPedido);

// Eliminar un detalle de pedido.
router.delete('/:pedidoId/:productoId', obtenerIDDetallePedidoValidator, DetallePedidoController.eliminar);

export default router;
