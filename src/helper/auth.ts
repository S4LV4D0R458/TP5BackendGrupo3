import "dotenv/config";
import type { NextFunction, Request, Response } from "express";
import jsonwebtoken from 'jsonwebtoken';
import { HttpError } from '../utils/http.js';


export function generarToken(id: number, email: string, rol: string) {
  const secret = process.env.JWT_TOKEN_SECRET;
  
  if (!secret) throw new Error("JWT_TOKEN_SECRET no está configurado");

  return jsonwebtoken.sign(
    {
      id,
      email,
      rol
    },
    secret,
    {
      expiresIn: "1h"
    }
  );
}

export function verificarToken(req: Request, res: Response, next: NextFunction) {
  const token = req.header('Authorization')?.replace('Bearer ', '');

  if (!token) {
    return res.status(401).json({ error: 'Token requerido' });
  }

  try {
    const dataToken = jsonwebtoken.verify(
      token,
      process.env.JWT_TOKEN_SECRET as string
    ) as { id: number; email: string; rol: string };

    (req as any).usuario = dataToken;

    next();
  } catch (error) {
    res.status(401).json({ error: 'Token no válido' });
  }
}

export function verificarAdmin(req: Request, res: Response, next: NextFunction) {
  const usuario = (req as any).usuario;
  console.log(usuario.rol)
  if (usuario.rol !== "ADMIN") {
    return res.status(403).json({
      error: "Acceso denegado"
    });
  }

  next();
}

export function verificarEmpleado(req: Request, res: Response, next: NextFunction) {
    const usuario = (req as any).usuario;
    if (usuario.rol !=="EMPLEADO_DISTRIBUIDORA") throw new HttpError(403, "Acceso denegado");
    next();
}

export function verificarAdminSucursal(req: Request, res: Response, next: NextFunction) {
    const usuario = (req as any).usuario;
    if (usuario.rol !=="ADMIN_SUCURSAL") throw new HttpError(403, "Acceso denegado");
    next();
}

export function verificarUser(req: Request, res: Response, next: NextFunction) {
  const usuario = (req as any).usuario;
  if (usuario.rol !=="USER") throw new HttpError(403,"Acceso denegado");
  next()
}

export function verificarEmpleadoLogistica(req: Request, res: Response, next: NextFunction) {
  const usuario = (req as any).usuario;
  if (usuario.rol !== "EMPLEADO_LOGISTICA") throw new HttpError(403, "Acceso denegado");
  next();
}

// Función que verifica los roles pero reutilizando funciones con el objetivo de verificar múltiples roles (EJ: verificarRol(verificarUser, verificarAdmin))
// Esto ayuda a que ambos roles están permitidos a realizar una operación de una ruta
export function verificarRol(...middlewares: ((
  req: Request,
  res: Response,
  next: NextFunction
) => any)[]) {
  return (req: Request, res: Response, next: NextFunction) => {
    const usuario = (req as any).usuario;

    if (!usuario) throw new HttpError(401,"Usuario no encontrado");

    const autorizado = middlewares.some((middleware) => {
      // Identificamos el rol que verifica cada middleware.
      const roles: Record<string, string> = {
        verificarAdmin: "ADMIN",
        verificarEmpleado: "EMPLEADO_DISTRIBUIDORA",
        verificarAdminSucursal: "ADMIN_SUCURSAL",
        verificarUser: "USER",
        verificarEmpleadoLogistica: "EMPLEADO_LOGISTICA"
      };

      return roles[middleware.name] === usuario.rol;
    });

    if (!autorizado) throw new HttpError(403, "Acceso denegado");

    next();
  };
}

export function verificarDueno(req: Request, res: Response, next: NextFunction) {
  const usuario = req.usuario;

  if (!usuario) throw new HttpError(401, "Usuario no autenticado");
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id <= 0) throw new HttpError(403, "ID de usuario inválido");

  if (usuario.id !== id) throw new HttpError(403, "No podés utilizar el ID de otro usuario");

  next();
}