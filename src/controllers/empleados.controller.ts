import * as Empleado from '../models/empleados.model.js';
import {HttpError, asyncHandler, parseId, requerir } from '../utils/http.js';

// Listar todos los empleados.
const listar = asyncHandler(async (req, res) => {
    const empleados = await Empleado.listar();

    res.status(200).json(empleados);
});

// Obtener un empleado por ID.
const obtener = asyncHandler(async (req, res) => {
    const id = parseId(req.params.id);

    const empleado = await Empleado.obtener(id);

    res.status(200).json(empleado);
});

// Obtener empleados por nombre.
const obtenerPorNombre = asyncHandler(async (req, res) => {
    const nombre = req.params.nombre;

    if (typeof nombre !== 'string' || !nombre.trim()) {
        throw new HttpError(400, "Nombre de empleado inválido");
    }

    const empleados = await Empleado.obtenerPorNombre(nombre);

    res.status(200).json(empleados);
});

// Obtener empleados por apellido.
const obtenerPorApellido = asyncHandler(async (req, res) => {
    const apellido = req.params.apellido;

    if (typeof apellido !== 'string' || !apellido.trim()) {
        throw new HttpError(400, "Apellido de empleado inválido");
    }

    const empleados = await Empleado.obtenerPorApellido(apellido);

    res.status(200).json(empleados);
});

// Obtener empleados por cargo.
const obtenerPorCargo = asyncHandler(async (req, res) => {
    const cargo = req.params.cargo;

    if (typeof cargo !== 'string' || !cargo.trim()) {
        throw new HttpError(400, "Cargo de empleado inválido");
    }

    const empleados = await Empleado.obtenerPorCargo(cargo);

    res.status(200).json(empleados);
});

// Obtener empleados eliminados lógicamente.
const obtenerEliminados = asyncHandler(async (req, res) => {
    const empleados = await Empleado.obtenerEliminados();

    res.status(200).json(empleados);
});

// Obtener pedidos asociados a un empleado.
const obtenerPedidos = asyncHandler(async (req, res) => {
    const id = parseId(req.params.id);

    const pedidos = await Empleado.obtenerPedidos(id);

    res.status(200).json(pedidos);
});

// Obtener ventas asociadas a un empleado.
const obtenerVentas = asyncHandler(async (req, res) => {
    const id = parseId(req.params.id);

    const ventas = await Empleado.obtenerVentas(id);

    res.status(200).json(ventas);
});

// Crear un empleado.
const crear = asyncHandler(async (req, res) => {
    const {
        nombre,
        apellido,
        cargo,
        email,
        password,
        telefono,
        DNI,
        direccion,
        provincia,
        salario,
        edad,
        cuil,
        fecha_ingreso,
        activo
    } = req.body;

    requerir(req.body, [
        'nombre',
        'apellido',
        'cargo',
        'email',
        'password',
        'telefono',
        'DNI',
        'direccion',
        'provincia',
        'edad',
        'cuil',
        'fecha_ingreso'
    ]);

    const datos = {
        nombre,
        apellido,
        cargo,
        email,
        password,
        telefono,
        DNI,
        direccion,
        provincia,
        edad,
        cuil,
        fecha_ingreso,
        ...(salario !== undefined && { salario }),
        ...(activo !== undefined && { activo })
    };

    const empleadoId = await Empleado.crear(datos);

    res.status(201).json({
        mensaje: "Empleado registrado correctamente",
        id: empleadoId
    });
});

// Actualizar un empleado.
const actualizar = asyncHandler(async (req, res) => {
    const id = parseId(req.params.id);

    const {
        nombre,
        apellido,
        cargo,
        email,
        telefono,
        DNI,
        direccion,
        provincia,
        salario,
        edad,
        cuil,
        fecha_ingreso,
        activo
    } = req.body;

    requerir(req.body, [
        'nombre',
        'apellido',
        'cargo',
        'email',
        'telefono',
        'DNI',
        'direccion',
        'provincia',
        'edad',
        'cuil',
        'fecha_ingreso'
    ]);

    const datos = {
        nombre,
        apellido,
        cargo,
        email,
        telefono,
        DNI,
        direccion,
        provincia,
        edad,
        cuil,
        fecha_ingreso,
        ...(salario !== undefined && { salario }),
        ...(activo !== undefined && { activo })
    };

    const empleado = await Empleado.actualizar(id, datos);

    res.status(200).json({
        mensaje: "Empleado actualizado correctamente",
        data: empleado
    });
});

// Eliminar un empleado (Soft Delete).
const eliminar = asyncHandler(async (req, res) => {
    const id = parseId(req.params.id);

    await Empleado.eliminar(id);

    res.status(200).json({
        mensaje: "Empleado eliminado correctamente"
    });
});

// Restaurar un empleado eliminado.
const restaurar = asyncHandler(async (req, res) => {
    const id = parseId(req.params.id);

    const empleado = await Empleado.restaurar(id);

    res.status(200).json({
        mensaje: "Empleado restaurado correctamente",
        data: empleado
    });
});

export {
    listar,
    obtener,
    obtenerPorNombre,
    obtenerPorApellido,
    obtenerPorCargo,
    obtenerEliminados,
    obtenerPedidos,
    obtenerVentas,
    crear,
    actualizar,
    eliminar,
    restaurar
};
