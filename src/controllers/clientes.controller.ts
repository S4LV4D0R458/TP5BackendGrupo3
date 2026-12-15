import * as Cliente from '../models/clientes.model.js';
import { HttpError, asyncHandler, parseId, requerir } from '../utils/http.js';

// Listar todos los clientes.
const listar = asyncHandler(async (req, res) => {
    const clientes = await Cliente.listar();
    res.status(200).json(clientes);
});

// Obtener un cliente por ID.
const obtener = asyncHandler(async (req, res) => {
    const id = parseId(req.params.id);
    const cliente = await Cliente.obtener(id);
    res.status(200).json(cliente);
});

// Obtener un cliente con sus relaciones.
const obtenerRelaciones = asyncHandler(async (req, res) => {
    const id = parseId(req.params.id);
    const cliente = await Cliente.obtenerRelaciones(id);
    res.status(200).json(cliente);
});

// Obtener clientes por nombre.
const obtenerPorNombre = asyncHandler(async (req, res) => {
    const nombre = req.params.nombre;
    if (typeof nombre !== 'string' || !nombre.trim()) {
        throw new HttpError(400, "Nombre de cliente inválido");
    }

    const clientes = await Cliente.obtenerPorNombre(nombre);
    res.status(200).json(clientes);
});

// Obtener clientes por apellido.
const obtenerPorApellido = asyncHandler(async (req, res) => {
    const apellido = req.params.apellido;
    if (typeof apellido !== 'string' || !apellido.trim()) {
        throw new HttpError(400, "Apellido de cliente inválido");
    }

    const clientes = await Cliente.obtenerPorApellido(apellido);
    res.status(200).json(clientes);
});

// Obtener clientes por empresa.
const obtenerPorEmpresa = asyncHandler(async (req, res) => {
    const empresa = req.params.empresa;
    if (typeof empresa !== 'string' || !empresa.trim()) {
        throw new HttpError(400, "Empresa de cliente inválida");
    }

    const clientes = await Cliente.obtenerPorEmpresa(empresa);
    res.status(200).json(clientes);
});

// Obtener un cliente por CUIL/CUIT.
const obtenerPorCuilCuit = asyncHandler(async (req, res) => {
    const cuilCuit = req.params.cuilCuit;
    if (typeof cuilCuit !== 'string' || !cuilCuit.trim()) {
        throw new HttpError(400, "CUIL/CUIT de cliente inválido");
    }

    const cliente = await Cliente.obtenerPorCuilCuit(cuilCuit);
    res.status(200).json(cliente);
});

// Obtener clientes por ciudad.
const obtenerPorCiudad = asyncHandler(async (req, res) => {
    const ciudad = req.params.ciudad;
    if (typeof ciudad !== 'string' || !ciudad.trim()) {
        throw new HttpError(400, "Ciudad inválida");
    }

    const clientes = await Cliente.obtenerPorCiudad(ciudad);
    res.status(200).json(clientes);
});

// Obtener clientes por provincia.
const obtenerPorProvincia = asyncHandler(async (req, res) => {
    const provincia = req.params.provincia;

    if (typeof provincia !== 'string' || !provincia.trim()) {
        throw new HttpError(400, "Provincia inválida");
    }

    const clientes = await Cliente.obtenerPorProvincia(provincia);
    res.status(200).json(clientes);
});

// Obtener clientes eliminados lógicamente.
const obtenerEliminados = asyncHandler(async (req, res) => {
    const clientes = await Cliente.obtenerEliminados();

    res.status(200).json(clientes);
});

// Crear un cliente.
const crear = asyncHandler(async (req, res) => {
    const {
        cuilCuit,
        nombre,
        apellido,
        empresa,
        telefono,
        email,
        password,
        direccion,
        ciudad,
        codigoPostal,
        DNI,
        razonSocial,
        saldoCuentaCorriente,
        limiteCredito,
        provincia,
        pais,
        activo
    } = req.body;

    requerir(req.body, [
        'cuilCuit',
        'nombre',
        'telefono',
        'email',
        'password',
        'direccion',
        'ciudad',
        'codigoPostal',
        'DNI',
        'provincia',
        'pais'
    ]);

    const datos = {
        cuilCuit,
        nombre,
        telefono,
        email,
        password,
        direccion,
        ciudad,
        codigoPostal,
        DNI,
        provincia,
        pais,

        ...(apellido !== undefined && { apellido }),
        ...(empresa !== undefined && { empresa }),
        ...(razonSocial !== undefined && { razonSocial }),
        ...(saldoCuentaCorriente !== undefined && {
            saldoCuentaCorriente
        }),
        ...(limiteCredito !== undefined && {
            limiteCredito
        }),
        ...(activo !== undefined && { activo })
    };

    const clienteId = await Cliente.crear(datos);

    res.status(201).json({
        mensaje: "Cliente registrado correctamente",
        id: clienteId
    });
});

// Actualizar un cliente.
const actualizar = asyncHandler(async (req, res) => {
    const id = parseId(req.params.id);

    const {
        cuilCuit,
        nombre,
        apellido,
        empresa,
        telefono,
        email,
        direccion,
        ciudad,
        codigoPostal,
        DNI,
        razonSocial,
        saldoCuentaCorriente,
        limiteCredito,
        provincia,
        pais,
        activo
    } = req.body;

    requerir(req.body, [
        'cuilCuit',
        'nombre',
        'telefono',
        'email',
        'direccion',
        'ciudad',
        'codigoPostal',
        'DNI',
        'provincia',
        'pais'
    ]);

    const datos = {
        cuilCuit,
        nombre,
        telefono,
        email,
        direccion,
        ciudad,
        codigoPostal,
        DNI,
        provincia,
        pais,
        ...(apellido !== undefined && { apellido }),
        ...(empresa !== undefined && { empresa }),
        ...(razonSocial !== undefined && { razonSocial }),
        ...(saldoCuentaCorriente !== undefined && {
            saldoCuentaCorriente
        }),
        ...(limiteCredito !== undefined && {
            limiteCredito
        }),
        ...(activo !== undefined && { activo })
    };

    const cliente = await Cliente.actualizar(id, datos);

    res.status(200).json({
        mensaje: "Cliente actualizado correctamente",
        data: cliente
    });
});

// Eliminar un cliente (Soft Delete).
const eliminar = asyncHandler(async (req, res) => {
    const id = parseId(req.params.id);

    await Cliente.eliminar(id);

    res.status(200).json({
        mensaje: "Cliente eliminado correctamente"
    });
});

// Restaurar un cliente eliminado.
const restaurar = asyncHandler(async (req, res) => {
    const id = parseId(req.params.id);

    const cliente = await Cliente.restaurar(id);

    res.status(200).json({
        mensaje: "Cliente restaurado correctamente",
        data: cliente
    });
});

export {
    listar,
    obtener,
    obtenerRelaciones,
    obtenerPorNombre,
    obtenerPorApellido,
    obtenerPorEmpresa,
    obtenerPorCuilCuit,
    obtenerPorCiudad,
    obtenerPorProvincia,
    obtenerEliminados,
    crear,
    actualizar,
    eliminar,
    restaurar
};
