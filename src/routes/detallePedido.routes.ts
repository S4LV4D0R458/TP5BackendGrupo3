
import { Router } from 'express';
import * as DetallePedidoController from '../controllers/detallePedido.controller.js';
import { createDetallePedidoValidator, updateDetallePedidoValidator, obtenerIDDetallePedidoValidator, obtenerPorPedidoValidator, obtenerPorProductoValidator, eliminarPorPedidoValidator } from '../validators/detallePedido.validator.js';
import { verificarToken, verificarRol, verificarAdmin, verificarAdminSucursal, verificarEmpleado } from '../helper/auth.js';

const router = Router();

// Listar todos los detalles de pedido.
router.get('/', DetallePedidoController.listar );

// Obtener detalles por ID de pedido.
router.get('/pedido/:pedidoId', verificarToken, obtenerPorPedidoValidator, DetallePedidoController.obtenerPorPedido);

// Obtener detalles de un pedido con todas sus relaciones.
router.get('/pedido/:pedidoId/relaciones', verificarToken, obtenerPorPedidoValidator, DetallePedidoController.obtenerPorPedidoRelaciones);

// Obtener detalles por ID de producto.
router.get('/producto/:productoId', verificarToken, obtenerPorProductoValidator, DetallePedidoController.obtenerPorProducto);

// Obtener un detalle con todas sus relaciones.
router.get('/:pedidoId/:productoId/relaciones', verificarToken, obtenerIDDetallePedidoValidator, DetallePedidoController.obtenerRelaciones);

// Obtener un detalle por clave primaria compuesta.
router.get('/:pedidoId/:productoId', verificarToken, obtenerIDDetallePedidoValidator, DetallePedidoController.obtener);

// Registrar un nuevo detalle de pedido.
router.post('/', verificarToken, verificarRol(verificarAdmin, verificarAdminSucursal, verificarEmpleado), createDetallePedidoValidator, DetallePedidoController.crear);

// Actualizar un detalle de pedido.
router.patch('/:pedidoId/:productoId', verificarToken, verificarRol(verificarAdmin, verificarAdminSucursal, verificarEmpleado), obtenerIDDetallePedidoValidator, updateDetallePedidoValidator, DetallePedidoController.actualizar);

// Eliminar todos los detalles de un pedido.
router.delete('/pedido/:pedidoId', verificarToken, verificarRol(verificarAdmin, verificarAdminSucursal), eliminarPorPedidoValidator, DetallePedidoController.eliminarPorPedido);

// Eliminar un detalle de pedido.
router.delete('/:pedidoId/:productoId', verificarToken, verificarRol(verificarAdmin, verificarAdminSucursal), obtenerIDDetallePedidoValidator, DetallePedidoController.eliminar);

export default router;
