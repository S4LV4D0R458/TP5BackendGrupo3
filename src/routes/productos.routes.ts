
import express from 'express';
import * as ctrl from '../controllers/productos.controller.js';
import { createProductoValidator, updateProductoValidator, obtenerIDProductoValidator, obtenerCodigoProductoValidator, obtenerCategoriaProductoValidator, obtenerProveedorProductoValidator, obtenerMarcaProductoValidator, obtenerEstadoProductoValidator, modificarStockProductoValidator } from '../validators/productos.validator.js';
import { verificarAdmin, verificarToken, verificarEmpleado, verificarRol, verificarUser, verificarAdminSucursal} from '../helper/auth.js';
const router = express.Router();


// Listar todos los productos.
router.get('/', verificarToken, verificarRol(verificarAdmin, verificarAdminSucursal, verificarEmpleado, verificarUser), ctrl.listar);

// Obtener producto por código.
router.get('/codigo/:codigo', verificarToken, verificarRol(verificarAdmin, verificarAdminSucursal, verificarEmpleado, verificarUser), obtenerCodigoProductoValidator, ctrl.obtenerPorCodigo);

// Obtener productos por categoría.
router.get('/categoria/:categoriaId', verificarToken, verificarRol(verificarAdmin, verificarAdminSucursal, verificarEmpleado, verificarUser), obtenerCategoriaProductoValidator, ctrl.obtenerPorCategoria);

// Obtener productos por proveedor.
router.get('/proveedor/:proveedorId', verificarToken, verificarAdmin, obtenerProveedorProductoValidator, ctrl.obtenerPorProveedor);

// Obtener productos por marca.
router.get('/marca/:marcaId', verificarToken, verificarRol(verificarAdmin, verificarAdminSucursal, verificarEmpleado, verificarUser), obtenerMarcaProductoValidator, ctrl.obtenerPorMarca);

// Obtener productos por estado.
router.get('/estado/:activo', verificarToken, verificarAdmin, obtenerEstadoProductoValidator, ctrl.obtenerPorEstado);

// Obtener producto por ID.
router.get('/:id', verificarToken, verificarRol(verificarAdmin, verificarAdminSucursal, verificarEmpleado, verificarUser), obtenerIDProductoValidator, ctrl.obtener);

// Crear producto.
router.post('/', verificarToken, verificarAdmin, createProductoValidator, ctrl.crear);

// Actualizar producto.
router.patch('/:id', verificarToken, verificarAdmin, obtenerIDProductoValidator, updateProductoValidator, ctrl.actualizar);

// Modificar stock del producto.
router.patch('/:id/stock', verificarToken, verificarRol(verificarAdmin, verificarAdminSucursal), obtenerIDProductoValidator, modificarStockProductoValidator, ctrl.modificarStock);

// Desactivar producto.
router.patch('/:id/desactivar', verificarToken, verificarAdmin, obtenerIDProductoValidator, ctrl.desactivar);

// Activar producto.
router.patch('/:id/activar', verificarToken, verificarAdmin, obtenerIDProductoValidator, ctrl.activar);

// Eliminar producto.
router.delete('/:id', verificarToken, verificarAdmin, obtenerIDProductoValidator, ctrl.eliminar);

export default router;