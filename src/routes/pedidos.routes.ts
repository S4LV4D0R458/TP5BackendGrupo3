
import { Router } from 'express';
import * as PedidoController from '../controllers/pedidos.controller.js';
import {
    createPedidoValidator,
    updatePedidoValidator,
    updateEstadoPedidoValidator,
    obtenerIDPedidoValidator,
    obtenerPorClienteValidator,
    obtenerPorEmpleadoValidator,
    obtenerPorCompaniaEnvioValidator,
    obtenerPorEstadoValidator,
    obtenerPorFechaValidator,
    obtenerPorFechaEntregaValidator,
    obtenerPorDireccionValidator
} from '../validators/pedidos.validator.js';
const router = Router();



// Listar todos los pedidos.
router.get(
    '/',
    PedidoController.listar
);

// Listar todos los pedidos con sus relaciones.
router.get(
    '/relaciones',
    PedidoController.listarConRelaciones
);

// Obtener pedidos pendientes.
router.get(
    '/pendientes',
    PedidoController.obtenerPendientes
);

// Obtener pedidos enviados.
router.get(
    '/enviados',
    PedidoController.obtenerEnviados
);

// Obtener pedidos entregados.
router.get(
    '/entregados',
    PedidoController.obtenerEntregados
);

// Obtener pedidos cancelados.
router.get(
    '/cancelados',
    PedidoController.obtenerCancelados
);

// Obtener pedidos reembolsados.
router.get(
    '/reembolsados',
    PedidoController.obtenerReembolsados
);

// Obtener pedidos por ID de cliente.
router.get(
    '/cliente/:clienteId',
    obtenerPorClienteValidator,
    PedidoController.obtenerPorCliente
);

// Obtener pedidos por ID de empleado.
router.get(
    '/empleado/:empleadoId',
    obtenerPorEmpleadoValidator,
    PedidoController.obtenerPorEmpleado
);

// Obtener pedidos por ID de compañía de envío.
router.get(
    '/compania/:companiaEnvioId',
    obtenerPorCompaniaEnvioValidator,
    PedidoController.obtenerPorCompaniaEnvio
);

// Obtener pedidos por estado.
router.get(
    '/estado/:estado',
    obtenerPorEstadoValidator,
    PedidoController.obtenerPorEstado
);

// Obtener pedidos por rango de fechas del pedido.
router.get(
    '/fecha',
    obtenerPorFechaValidator,
    PedidoController.obtenerPorFecha
);

// Obtener pedidos por rango de fechas de entrega.
router.get(
    '/fecha-entrega',
    obtenerPorFechaEntregaValidator,
    PedidoController.obtenerPorFechaEntrega
);

// Obtener pedidos por dirección de entrega.
router.get(
    '/direccion/:direccion',
    obtenerPorDireccionValidator,
    PedidoController.obtenerPorDireccion
);

// Obtener un pedido con todas sus relaciones por ID.
router.get(
    '/:id/relaciones',
    obtenerIDPedidoValidator,
    PedidoController.obtenerRelaciones
);

// Obtener un pedido por ID.
router.get(
    '/:id',
    obtenerIDPedidoValidator,
    PedidoController.obtener
);

// Registrar un nuevo pedido.
router.post(
    '/',
    createPedidoValidator,
    PedidoController.crear
);

// Actualizar los datos de un pedido.
router.put(
    '/:id',
    obtenerIDPedidoValidator,
    updatePedidoValidator,
    PedidoController.actualizar
);


// Actualizar únicamente el estado de un pedido.
router.patch(
    '/:id/estado',
    obtenerIDPedidoValidator,
    updateEstadoPedidoValidator,
    PedidoController.actualizarEstado
);

// Eliminar un pedido.
router.delete(
    '/:id',
    obtenerIDPedidoValidator,
    PedidoController.eliminar
);

export default router;
