
import { solicitar } from './api';

export const authService = {

  // INICIAR SESIÓN
  async login({ email, password }) {

    const correo = email.trim().toLowerCase();

    const respuesta = await solicitar('/api/v1/auth/login', {
      method: 'POST',
      body: JSON.stringify({
        correo,
        password
      })
    });

    if (!respuesta?.token) {
      throw new Error('El servidor no devolvió un token válido.');
    }

    return {
      token: respuesta.token,
      usuario: {
        id: respuesta.id,
        nombre: respuesta.usuario,
        correo,
        rol: respuesta.rol
      }
    };
  },

  // REGISTRAR USUARIO
  async registrar({ nombre, email, password }) {

    const respuesta = await solicitar('/api/v1/users/register', {
      method: 'POST',
      body: JSON.stringify({
        nombre: nombre.trim(),
        correo: email.trim().toLowerCase(),
        password,
        rol: 'CLIENTE'
      })
    });

    return {
      usuario: {
        id: respuesta.id,
        nombre: respuesta.nombre,
        correo: respuesta.correo,
        rol: respuesta.rol
      }
    };
  }
};
