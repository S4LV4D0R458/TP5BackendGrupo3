import express from "express";
import cors from 'cors';
import morgan from 'morgan';

import { errorHandler, noEncontrada } from './middlewares/errorHandler.js';
import pedidosRoutes from './routes/pedidos.routes.js';
import productosRoutes from './routes/productos.routes.js';
import proveedoresRoutes from './routes/proveedores.routes.js';
import categoriasRoutes from './routes/categorias.routes.js';
import clientesRoutes from './routes/clientes.routes.js';
import empleadosRoutes from './routes/empleados.routes.js';
import companiasEnvioRoutes from './routes/companiasEnvio.routes.js';
import reportesRoutes from './routes/reportes.routes.js';
import impuestoRoutes from './routes/impuesto.routes.js';
import sucursalesRoutes from './routes/sucursales.routes.js';
import movimientoSucursalesRoutes from './routes/movimientoSucursal.routes.js';
import inventarioRoutes from './routes/inventario.routes.js';
import facturaRoutes from './routes/facturas.routes.js';
import reembolsoRoutes from './routes/reembolso.routes.js';
import stockRoutes from './routes/stock.routes.js';
import enviosRoutes from './routes/envios.routes.js';
import unidadMedidaRoutes from './routes/unidadMedida.routes.js';
import ventaRoutes from './routes/venta.routes.js';
import loteRoutes from './routes/lote.routes.js';
import marcaRoutes from './routes/marca.routes.js';
import detallePedidoRoutes from './routes/detallePedido.routes.js';
import usuariosRoutes from './routes/usuarios.routes.js';

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(morgan('dev'));
app.use(express.json());
app.use(cors());

app.use('/api/proveedores', proveedoresRoutes);
app.use('/api/productos', productosRoutes);
app.use('/api/pedidos', pedidosRoutes);
app.use('/api/categorias', categoriasRoutes);
app.use('/api/clientes', clientesRoutes);
app.use('/api/empleados', empleadosRoutes);
app.use('/api/companias-envio', companiasEnvioRoutes);
app.use('/api/reportes', reportesRoutes);
app.use('/api/impuestos', impuestoRoutes);
app.use('/api/sucursales', sucursalesRoutes);
app.use('/api/movimiento_sucursales', movimientoSucursalesRoutes);
app.use('/api/inventario', inventarioRoutes);
app.use('/api/factura', facturaRoutes);
app.use('/api/reembolso', reembolsoRoutes);
app.use('/api/stock', stockRoutes); // Compatibilidad con el prefijo usado antes
app.use('/api/envios', enviosRoutes);
app.use('/api/unidad_medida', unidadMedidaRoutes);
app.use('/api/ventas', ventaRoutes);
app.use('/api/lote', loteRoutes);
app.use('/api/marca', marcaRoutes);
app.use('/api/marcas', marcaRoutes);
app.use('/api/detalle-pedido', detallePedidoRoutes);
app.use('/api/detalle_pedido', detallePedidoRoutes);
app.use('/api/usuarios', usuariosRoutes);

app.get('/', (req, res) => {
  res.send('Distribuidora principal');
});

app.use(noEncontrada);
app.use(errorHandler); // siempre al final

app.listen(PORT, () => {
  console.log(`Server escuchando en el puerto ${PORT}!!`);
});
