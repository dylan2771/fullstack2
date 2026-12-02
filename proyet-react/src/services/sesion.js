
const CLAVE = 'sesion';

function vencida(sesion) {
  if (!sesion?.token) return true;

  try {
    const partes = sesion.token.split('.');
    if (partes.length !== 3) return true;

    const base64 = partes[1]
      .replace(/-/g, '+')
      .replace(/_/g, '/');

    const payload = JSON.parse(atob(base64));

    if (!payload.exp) return true;

    return payload.exp * 1000 <= Date.now();

  } catch {
    return true;
  }
}

export function leerSesion() {
  const texto = localStorage.getItem(CLAVE);

  if (!texto) return null;

  try {
    const sesion = JSON.parse(texto);

    if (vencida(sesion)) {
      borrarSesion();
      return null;
    }

    return sesion;

  } catch {
    borrarSesion();
    return null;
  }
}

export function guardarSesion(sesion) {
  localStorage.setItem(CLAVE, JSON.stringify(sesion));
}

export function borrarSesion() {
  localStorage.removeItem(CLAVE);
}
