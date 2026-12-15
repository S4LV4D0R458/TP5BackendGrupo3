import { prisma } from "../config/prisma.js";
import type { Request, Response } from 'express';
import bcrypt from "bcrypt";
import { generarToken } from "../helper/auth.js";
import { HttpError } from '../utils/http.js';

class usuariosController {
  async register(req: Request, res: Response) {
    try {
      const { nombre, apellido, email, password } = req.body;

      const existeUsuario = await prisma.usuario.findUnique({
        where: {
          email
        }
      });

      if (existeUsuario) { throw new HttpError(400, "El email ya se encuentra registrado"); }

      const passwordHash = await bcrypt.hash(password, 10);
      const usuario = await prisma.usuario.create({
        data: {
          nombre,
          apellido,
          email,
          password: passwordHash,
          rol: "USER"
        },
        omit: {
          password
        }
      });


      return res.status(201).json({
        mensaje: "Usuario creado correctamente",
        usuario
      });

    } catch (err) {
          if (err instanceof Error) {
        return res.status(500).json({
          error: err.message
        });}
    }
}

async login(req: Request, res: Response) {
    try {
      const { email, password } = req.body;

      const usuario = await prisma.usuario.findUnique({
        where: {
          email
        }
      });

      if (!usuario) { throw new HttpError(401, "Credenciales inválidas");}

      if (!usuario.activo) { throw new HttpError(403, "Usuario inactivo");}

      const passwordValida = await bcrypt.compare(
        password,
        usuario.password
      );

      if (!passwordValida) { throw new HttpError(401, "Credenciales inválidas");
}

      const token = generarToken(usuario.id, email, usuario.rol);
      const { password: passwordOculta, ...usuarioSeguro } = usuario;

      return res.status(200).json({
        mensaje: "Login exitoso",
        token,
        usuario: usuarioSeguro

      });
    } catch (err) {
      if (err instanceof Error) {
        return res.status(500).json({
          error: err.message
        });
      }
    }
  }

  async eliminar(req: Request, res: Response) {
    try {
      const { id } = req.params;

      const usuario = await prisma.usuario.findUnique({
        where: {
          id: Number(id)
        }
      });

      if (!usuario) { throw new HttpError(404, "Usuario no encontrado");}

      const usuarioActualizado = await prisma.usuario.update({
        where: {
          id: Number(id)
        },
        data: {
          activo: false
        }
      });

      return res.status(200).json({
        mensaje: "Usuario fue desactivado correctamente",
        // usuario: usuarioActualizado
      });

    } catch (err) {
      if (err instanceof Error) {
        return res.status(500).json({
          error: err.message
        });
      }
    }
  }

  async consultar(req: Request, res: Response) {
    try {
      const usuarios = await prisma.usuario.findMany({
        where: {
          activo: true
        },
        select: {
          id: true,
          nombre: true,
          email: true,
          rol: true,
          activo: true,
          createdAt: true,
          updatedAt: true
        }
      });

      return res.status(200).json(usuarios);

    } catch (err) {
      if (err instanceof Error) {
        return res.status(500).json({
          error: err.message
        });
      }
    }
  }

  async consultarDetalle(req: Request, res: Response) {
    try {
      const { id } = req.params;

      const usuario = await prisma.usuario.findFirst({
        where: {
          id: Number(id),
          activo: true
        },
        select: {
          id: true,
          nombre: true,
          email: true,
          rol: true,
          activo: true,
          createdAt: true,
          updatedAt: true
        }
      });

      if (!usuario) throw new HttpError(404, "Usuario no encontrado");

      return res.status(200).json(usuario);

    } catch (err) {
      if (err instanceof Error) {
        return res.status(500).json({
          error: err.message
        });
      }
    }
  }

  async actualizar(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const { nombre, email, password, rol, activo } = req.body;

      const usuario = await prisma.usuario.findUnique({
        where: {
          id: Number(id)
        }
      });

      if (!usuario) throw new HttpError(404, "Usuario no encontrado");
      if (email && email !== usuario.email) {
        const existeEmail = await prisma.usuario.findUnique({
          where: {
            email
          }
        });

        if (existeEmail) throw new HttpError(400, "El email ya se encuentra registrado");
    }

      let passwordHash = usuario.password;

      if (password) {
        passwordHash = await bcrypt.hash(password, 10);
      }

      const usuarioActualizado = await prisma.usuario.update({
        where: {
          id: Number(id)
        },
        data: {
          nombre,
          email,
          password: passwordHash,
          rol,
          activo
        },
        select: {
          id: true,
          nombre: true,
          email: true,
          rol: true,
          activo: true,
          createdAt: true,
          updatedAt: true
        }
      });

      return res.status(200).json({
        mensaje: "Usuario actualizado correctamente",
        usuario: usuarioActualizado
      });

    } catch (err) {
      console.log(err)
      if (err instanceof Error) {
        return res.status(500).json({
          error: err.message
        });
      }
    }
  }

  async actualizarParcial(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const { nombre, email, password, activo } = req.body;

      const usuario = await prisma.usuario.findUnique({
        where: {
          id: Number(id)
        }
      });

      if (!usuario) throw new HttpError(404, "Usuario no encontrado")
      const data: any = {};

      if (nombre !== undefined) {
        data.nombre = nombre;
      }

      if (email !== undefined) {
        const existeEmail = await prisma.usuario.findFirst({
          where: {
            email,
            NOT: {
              id: Number(id)
            }
          }
        });

        if (existeEmail) throw new HttpError(400, "El email ya se encuentra registrado");
        data.email = email;
      }

      if (password !== undefined) {
        data.password = await bcrypt.hash(password, 10);
      }

      // Fundamental para ruta pública 
      if (req.body.rol !== "USER") throw new HttpError(403, "Acceso denegado");

      if (activo !== undefined) {
        data.activo = activo;
      }

      const usuarioActualizado = await prisma.usuario.update({
        where: {
          id: Number(id)
        },
        data,
        select: {
          id: true,
          nombre: true,
          email: true,
          rol: false,
          activo: true,
          createdAt: true,
          updatedAt: true
        }
      });

      return res.status(200).json({
        mensaje: "Usuario actualizado correctamente",
        usuario: usuarioActualizado
      });

    } catch (err) {
      if (err instanceof Error) {
        return res.status(500).json({
          error: err.message
        });
      }
    }
  }
}

export default new usuariosController()