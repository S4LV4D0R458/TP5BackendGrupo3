## 1. Instalación

Al descargar el proyecto, la base de datos se instala de forma separada del repositorio (XAMPP). 

# Pasos: 

- Iniciar MySQL y Apache desde XAMPP.
    
- En la carpeta del proyecto, instalar las versiones fijadas del package.json con el comando: npm ci
    
- Crear archivo .env en la raíz. La API y Prisma CLI usan usan variables distinta y deben apuntar a la misma base: 

.env:
    DATABASE_URL="mysql://root:@localhost:3306/distribuidora"
    DB_HOST=localhost
    DB_PORT=3306
    DB_USER=root
    DB_PASSWORD=
    DB_NAME=distribuidora
    (Implementar JWT_TOKEN_SECRET = código)

 - Generar el cliente Prisma que no está incluido:  

npx prisma generate --config .\prisma7.config.ts

 - Si la base existe y funciona en XAMPP: no requiere importar otra vez, sino, verifica las migraciones con:

npx prisma migrate status --config .\prisma7.config.ts

- Si necesita restaurar los datos del proyecto, debe crear primero una base vacía llamada distribuidora y ejecutar el respaldo incluido:

npx prisma db execute --config .\prisma7.config.ts --file .\database.sql


- Por último, verificar e iniciar la API:

npx tsc --noEmit
npm run dev

- Estaría funcionando correctamente el proyecto y ejecutando las rutas mediante PostMan o Thunder CLI, para ello, se importa las rutas realizadas en JSON llamado API Distribuidora - Grupo 3.

## 3.1 Utilización de datos
Para comentarle, integré los datos hechos a la DB con el siguiente comando:

    npx prisma db execute --config .\prisma7.config.ts --file .\database.sql

La API se conecta usando `DB_HOST`, `DB_PORT`, `DB_USER`, `DB_PASSWORD` y `DB_NAME`. Estas variables deben apuntar a la misma base configurada en `DATABASE_URL`, que utiliza Prisma CLI.

## Diferencia entre `$queryRaw` y `$executeRaw`
`$queryRaw` sirve para consultas que devuelven filas como un SELECT, pero devuelve un arreglo con los datos. EJ:

  const productos = await prisma.$queryRaw`SELECT id, nombre FROM productos WHERE stock < ${limite}`;

`$executeRaw` ejecuta operaciones que no devuelven filas (INSERT, UPDATE o DELETE), devuelve un número con la cantidad de filas afectadas. EJ:

      const actualizados = await prisma.$executeRaw`UPDATE productos SET activo = ${false} WHERE stock = ${0}`;

## 3.2 Parámetros y prevención de inyeccíon SQL
`${id}` se considera como parámetro separado de la estructura SQL. La DB recibe la consulta y el valor por separado, en vez de interpretar como parte del código SQL.
Si el id contiene un texto malicioso, se tratará como valor y no como una instrucción SQL. Por ejemplo, uso correcto:

    const filas = await prisma.$queryRaw`SELECT * FROM productos WHERE id = ${id}`;

Uso incorrecto:

    const sql = `SELECT * FROM usuarios WHERE email = '${email}'`;

# 3.3 Cuándo justificar SQL Puro
Cuando una consulta es difícil o menos eficiente de expresar con Prisma, ejemplo:
    - Informes complejos de muchas uniones, agrupaciones o cálculos
    - Funciones específicas como algunas operaciones en JSON o una búsqueda
    - Consultas analíticas con función de ventana
    - Optimización medida y mejora del rendimiento

## 3.4 Ruta de informe agregada
 Agregué `GET /api/reportes/productos-mas-vendidos`, que usa `prisma.$queryRaw` para contar las unidades vendidas y los pedidos distintos por producto. Excluye los pedidos cancelados y acepta el parámetro opcional `limite` por defecto `10`, con un rango válido de `1` a `100`.

    const rows = await prisma.$queryRaw<ProductoMasVendido[]>`
    SELECT p.id AS producto_id,
           p.nombre AS producto,
           CAST(SUM(dp.cantidad) AS UNSIGNED) AS unidades_vendidas,
           COUNT(DISTINCT pe.id) AS pedidos_distintos
    FROM productos p
    INNER JOIN detalle_pedido dp ON dp.producto_id = p.id
    INNER JOIN pedidos pe ON pe.id = dp.pedido_id
    WHERE pe.estado <> 'cancelado'
    GROUP BY p.id, p.nombre
    ORDER BY unidades_vendidas DESC, p.nombre ASC
    LIMIT ${limite}
  `;

## 4. Arquitectura y flujo de una solicitud

La API está organizada en capas. Para una solicitud normal, el orden de ejecución es:

```text
Cliente HTTP
  -> middlewares globales de Express
  -> router y ruta del recurso
  -> validadores de entrada (si la ruta los define)
  -> controlador
  -> modelo (fachada actual)
  -> repositorio
  -> Prisma Client
  -> adaptador MariaDB y pool de conexiones
  -> base de datos
```

La respuesta vuelve desde la base de datos por los mismos componentes en sentido inverso. Las capas cumplen estas responsabilidades:

1. **Aplicación y middlewares globales** (`src/index.ts`): crea Express, registra el log HTTP (`morgan`), interpreta cuerpos JSON, configura CORS y monta los routers bajo `/api`.
2. **Rutas** (`src/routes/`): asocian método y URL con los validadores y el controlador correspondiente. Por ejemplo, `POST /api/pedidos` se define en `src/routes/pedidos.routes.ts`.
3. **Validadores** (`src/validators/` y `src/middlewares/validateRequest.ts`): revisan parámetros y cuerpos HTTP. Si encuentran errores, responden `400` y detienen el flujo antes del controlador.
4. **Controladores** (`src/controllers/`): coordinan la operación HTTP, aplican validaciones y reglas del caso de uso, llaman al modelo y construyen la respuesta. Los controladores asíncronos usan `asyncHandler` para enviar errores al middleware global.
5. **Modelos** (`src/models/`): en la estructura actual son una fachada delgada que reexporta funciones de los repositorios. No hay una capa `services/` separada; parte de las reglas del caso de uso está en controladores y parte en repositorios.
6. **Repositorios** (`src/repositories/`): implementan el acceso a datos con Prisma, las consultas y las transacciones. `src/config/prisma.ts` crea el pool MariaDB y configura el adaptador usado por Prisma Client.
7. **Manejo de errores** (`src/middlewares/errorHandler.ts`): `noEncontrada` responde por rutas inexistentes y `errorHandler` traduce errores conocidos a respuestas HTTP; los errores inesperados se registran en el servidor y devuelven `500`.

### Ejemplo: creación de un pedido

Al recibir `POST /api/pedidos`, la ruta ejecuta `validarCrearPedido` y, si los datos pasan la validación, llama al controlador `crear`. El controlador valida y normaliza los datos del pedido y delega la operación al repositorio mediante el modelo.

El repositorio crea el pedido dentro de una transacción: verifica que cada producto esté activo, descuenta el stock solo si alcanza, registra cada detalle y calcula el total con el costo de envío. Si un producto no existe, falta stock o falla una escritura, la transacción se revierte para no dejar un pedido parcial. Al finalizar, el controlador vuelve a consultar el pedido completo y responde `201` con sus datos.

Así, el orden importa: las rutas deben ejecutarse antes de la ruta 404 y el middleware de errores debe quedar al final. Las reglas que protegen la integridad de una operación (como el descuento de stock) deben ejecutarse dentro de la transacción del repositorio, no solo en la validación HTTP.

## 5. Módulos del negocio modelados con Prisma

El schema de Prisma (`prisma/schema.prisma`) define las entidades, sus campos y sus relaciones con la base de datos. Los modelos no son módulos aislados: las claves foráneas expresan cómo se conectan y Prisma las expone como relaciones tipadas. Los prefijos indicados son las rutas registradas actualmente en `src/index.ts`.

### 5.1 Catálogo

El catálogo describe qué productos comercializa la distribuidora y cómo se clasifican:

- **Producto** (`/api/productos`): entidad central del catálogo. Guarda código, nombre, precio, stock general, stock mínimo y estado activo; se relaciona con categoría, proveedor, marca, unidad de medida e impuesto. También se vincula con detalles de pedido, lotes, stock por sucursal y movimientos de sucursal.
- **Categoría** (`/api/categorias`): clasifica productos y admite jerarquía mediante una categoría padre y sus subcategorías.
- **Marca**: identifica la marca de los productos. Está definida en Prisma y relacionada con `Producto`, pero actualmente no hay un router `/api/marcas` montado en la aplicación.
- **Proveedor** (`/api/proveedores`): identifica quién suministra productos y almacena sus datos comerciales, contacto y plazo/días de entrega. Por eso pertenece al catálogo y también se relaciona con el módulo de personas.
- **UnidadMedida** (`/api/unidad_medida`): define unidades como unidad, caja, kilogramo o litro; un producto tiene una unidad y una unidad puede corresponder a muchos productos.
- **Impuesto** (`/api/impuestos`): define códigos y porcentajes impositivos que pueden asociarse a varios productos.

### 5.2 Personas

- **Cliente** (`/api/clientes`): persona o empresa que compra. Puede tener pedidos, ventas y reembolsos; el modelo incluye datos fiscales y comerciales, cuenta corriente, límite de crédito y marcas de borrado lógico.
- **Empleado** (`/api/empleados`): empleado que procesa pedidos y ventas; guarda sus datos laborales y también contempla borrado lógico.
- **Proveedor** (`/api/proveedores`): aunque aparece también en Catálogo, representa a la empresa/persona que abastece productos; la relación `Proveedor -> Producto` permite consultar qué artículos suministra.

### 5.3 Ventas y pedidos

- **Venta** (`/api/ventas`): registra una operación de venta con número único, cliente, empleado, importes, estado y tipo de comprobante. En el schema actual no tiene una relación de líneas de producto; no debe confundirse con `Pedido`.
- **Pedido** (`/api/pedidos`): registra una solicitud de compra asociada a un cliente, un empleado y una compañía de envío, con fechas, estado, dirección, costo de envío y total.
- **DetallePedido** (`/api/pedidos/:pedidoId/detalle`): representa cada producto y cantidad incluidos en un pedido, junto con precio unitario y descuento. Su clave primaria compuesta (`pedidoId`, `productoId`) evita repetir el mismo producto en un pedido; al eliminar el pedido, sus detalles se eliminan en cascada.
- **Factura** (`/api/factura`): comprobante asociado a una venta. La relación es uno a uno: cada factura pertenece a una venta y `ventaId` es único.
- **Reembolso** (`/api/reembolso`): registra el motivo, fecha y estado de una devolución, relacionada con una venta y un cliente.

### 5.4 Inventario

- **Sucursales** (`/api/sucursales`): representa los locales o depósitos de la distribuidora y se relaciona con stocks, inventarios y movimientos.
- **Stock** (`/api/stock`): registra la cantidad y el stock reservado para una combinación de producto y sucursal. La restricción única sobre (`productoId`, `sucursalId`) permite una sola fila por combinación.
- **Lote** (`/api/lote`): controla cantidades por lote, fecha de fabricación y vencimiento. El número de lote es único para cada producto.
- **Inventario** (`/api/inventario`): registra fecha, estado y observación asociados a una sucursal. En el schema actual no contiene líneas de conteo ni una relación directa con `Stock`; no representa por sí solo el detalle de existencias contadas.
- **MovimientoSucursal** (`/api/movimiento_sucursales`): registra entradas o salidas de un producto en una sucursal, su cantidad, motivo y estado; puede asociarse opcionalmente a un pedido.

### 5.5 Logística

- **CompaniaEnvio** (`/api/companias-envio`): almacena los datos de las empresas transportistas y se relaciona con pedidos y registros de envío.
- **Envios** (`/api/envios`): registra un envío vinculado a un pedido y a una compañía, con fecha y estado. Es el seguimiento logístico asociado al pedido; el pedido mantiene además sus propios campos de estado y fechas.

### 5.6 Relaciones principales

```text
Proveedor ──< Producto >── Categoria
                       ├── Marca
                       ├── UnidadMedida
                       └── Impuesto

Cliente ──< Pedido >── Empleado
             ├──< DetallePedido >── Producto
             ├──< Envios >── CompaniaEnvio
             └──< MovimientoSucursal

Cliente ──< Venta >── Empleado
             ├── Factura (uno a uno)
             └──< Reembolso
Cliente ─────────────────< Reembolso

Sucursal ──< Stock >── Producto
    ├──< Inventario
    └──< MovimientoSucursal >── Producto

Producto ──< Lote
```

En las relaciones `A ──< B`, un registro de `A` puede relacionarse con varios registros de `B`. El diagrama resume las relaciones definidas en Prisma; no implica que todos los módulos tengan el mismo nivel de operaciones o endpoints implementados.
