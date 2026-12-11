
import express from 'express';
import * as ctrl from '../controllers/productos.controller.js';
import {
    createProductoValidator,
    updateProductoValidator,
    obtenerIDProductoValidator,
    obtenerCodigoProductoValidator,
    obtenerCategoriaProductoValidator,
    obtenerProveedorProductoValidator,
    obtenerMarcaProductoValidator,
    obtenerEstadoProductoValidator,
    modificarStockProductoValidator
} from '../validators/productos.validator.js';
const router = express.Router();


// Listar todos los productos
router.get('/', ctrl.listar);


// Obtener producto por código
router.get('/codigo/:codigo', obtenerCodigoProductoValidator, ctrl.obtenerPorCodigo);


// Obtener productos por categoría
router.get('/categoria/:categoriaId', obtenerCategoriaProductoValidator, ctrl.obtenerPorCategoria);


// Obtener productos por proveedor
router.get('/proveedor/:proveedorId', obtenerProveedorProductoValidator, ctrl.obtenerPorProveedor);

// Obtener productos por marca
router.get('/marca/:marcaId', obtenerMarcaProductoValidator, ctrl.obtenerPorMarca);


// Obtener productos por estado
router.get('/estado/:activo', obtenerEstadoProductoValidator, ctrl.obtenerPorEstado);


// Obtener producto por ID
router.get('/:id', obtenerIDProductoValidator, ctrl.obtener);


// Crear producto
router.post('/', createProductoValidator, ctrl.crear);


// Actualizar producto
router.patch('/:id', obtenerIDProductoValidator, updateProductoValidator, ctrl.actualizar);


// Modificar stock del producto
router.patch('/:id/stock', obtenerIDProductoValidator, modificarStockProductoValidator, ctrl.modificarStock);


// Desactivar producto
router.patch('/:id/desactivar', obtenerIDProductoValidator, ctrl.desactivar);


// Activar producto
router.patch('/:id/activar', obtenerIDProductoValidator, ctrl.activar);


// Eliminar producto
router.delete('/:id', obtenerIDProductoValidator, ctrl.eliminar);


export default router;