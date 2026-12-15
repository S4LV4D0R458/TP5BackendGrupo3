
import { Router } from 'express';
import * as PedidoController from '../controllers/pedidos.controller.js';
import { createPedidoValidator, updatePedidoValidator, updateEstadoPedidoValidator, obtenerIDPedidoValidator, obtenerPorClienteValidator, obtenerPorEmpleadoValidator, obtenerPorCompaniaEnvioValidator, obtenerPorEstadoValidator, obtenerPorFechaValidator, obtenerPorFechaEntregaValidator, obtenerPorDireccionValidator} from '../validators/pedidos.validator.js';
import { verificarAdmin, verificarToken, verificarRol, verificarEmpleado, verificarUser, verificarEmpleadoLogistica} from '../helper/auth.js';
const router = Router();



// GET: Listar todos los pedidos.
router.get('/', verificarToken, verificarAdmin, PedidoController.listar);

// GET: Listar todos los pedidos con sus relaciones.
router.get('/relaciones', verificarToken, verificarAdmin, PedidoController.listarConRelaciones);

// GET: Obtener pedidos pendientes.
router.get('/pendientes', verificarToken, verificarAdmin, PedidoController.obtenerPendientes);

// GET: Obtener pedidos enviados.
router.get('/enviados', verificarToken, verificarAdmin, PedidoController.obtenerEnviados);

// GET: Obtener pedidos entregados.
router.get('/entregados', verificarToken, verificarAdmin, PedidoController.obtenerEntregados);

// GET: Obtener pedidos cancelados.
router.get('/cancelados', verificarToken, verificarAdmin, PedidoController.obtenerCancelados);

// GET: Obtener pedidos reembolsados.
router.get('/reembolsados', verificarToken, verificarAdmin, PedidoController.obtenerReembolsados);

// GET: Obtener pedidos por cliente.
router.get('/cliente/:clienteId', verificarToken, verificarRol(verificarAdmin, verificarEmpleado, verificarUser), obtenerPorClienteValidator, PedidoController.obtenerPorCliente);

// GET: Obtener pedidos por empleado.
router.get('/empleado/:empleadoId', verificarToken, verificarAdmin, obtenerPorEmpleadoValidator, PedidoController.obtenerPorEmpleado);

// GET: Obtener pedidos por compañía de envío.
router.get('/compania/:companiaEnvioId', verificarToken, verificarRol(verificarAdmin, verificarEmpleadoLogistica), obtenerPorCompaniaEnvioValidator, PedidoController.obtenerPorCompaniaEnvio);

// GET: Obtener pedidos por estado.
router.get('/estado/:estado', verificarToken, verificarRol(verificarAdmin, verificarEmpleado, verificarEmpleadoLogistica), obtenerPorEstadoValidator, PedidoController.obtenerPorEstado);

// GET: Obtener pedidos por rango de fechas.
router.get('/fecha', verificarToken, verificarRol(verificarAdmin, verificarEmpleado), obtenerPorFechaValidator, PedidoController.obtenerPorFecha);

// GET: Obtener pedidos por fecha de entrega.
router.get('/fecha-entrega', verificarToken, verificarRol(verificarAdmin, verificarEmpleadoLogistica), obtenerPorFechaEntregaValidator, PedidoController.obtenerPorFechaEntrega);

// GET: Obtener pedidos por dirección de entrega.
router.get('/direccion/:direccion', verificarToken, verificarRol(verificarAdmin, verificarEmpleadoLogistica), obtenerPorDireccionValidator, PedidoController.obtenerPorDireccion);

// GET: Obtener un pedido con todas sus relaciones.
router.get('/:id/relaciones', verificarToken, verificarRol(verificarAdmin, verificarEmpleado), obtenerIDPedidoValidator, PedidoController.obtenerRelaciones);

// GET: Obtener un pedido por ID.
router.get('/:id', verificarToken, verificarRol(verificarAdmin, verificarEmpleado), obtenerIDPedidoValidator, PedidoController.obtener);

// POST: Registrar un nuevo pedido.
router.post('/', verificarToken, verificarRol(verificarAdmin, verificarEmpleado, verificarUser), createPedidoValidator, PedidoController.crear);

// PUT: Actualizar los datos de un pedido.
router.put('/:id', verificarToken, verificarRol(verificarAdmin, verificarEmpleado), obtenerIDPedidoValidator, updatePedidoValidator, PedidoController.actualizar);

// PATCH: Actualizar únicamente el estado de un pedido.
router.patch('/:id/estado', verificarToken, verificarRol(verificarAdmin, verificarEmpleadoLogistica), obtenerIDPedidoValidator, updateEstadoPedidoValidator, PedidoController.actualizarEstado);

// DELETE: Eliminar un pedido.
router.delete('/:id', verificarToken, verificarAdmin, obtenerIDPedidoValidator, PedidoController.eliminar);

export default router;