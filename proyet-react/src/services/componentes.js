// src/services/componentes.js
import { solicitar } from './api';

export const componentesService = {
  // Catálogo general (component-service)
  listarTodos: (opciones) => solicitar('/api/v1/components', opciones),
  obtenerComponente: (id, opciones) => solicitar(`/api/v1/components/${id}`, opciones),

  // Microservicios individuales por categoría
  listarCpus: (opciones) => solicitar('/api/v1/cpus', opciones),
  listarGpus: (opciones) => solicitar('/api/v1/gpus', opciones),
  listarMotherboards: (opciones) => solicitar('/api/v1/motherboards', opciones),
  listarRams: (opciones) => solicitar('/api/v1/rams', opciones),
  listarStorages: (opciones) => solicitar('/api/v1/storages', opciones),
  listarPsus: (opciones) => solicitar('/api/v1/psus', opciones),

  // Compatibilidad y Armador (compatibility-service & builder-service)
  validarCompatibilidad: (datos, opciones = {}) =>
    solicitar('/api/v1/compatibility', {
      method: 'POST',
      body: JSON.stringify(datos),
      ...opciones,
    }),

  listarBuilders: (opciones) => solicitar('/api/v1/builders', opciones),
  crearBuilder: (datos, opciones = {}) =>
    solicitar('/api/v1/builders', {
      method: 'POST',
      body: JSON.stringify(datos),
      ...opciones,
    }),

  // Alias para no romper llamadas antiguas que usen .listar() o .obtener()
  listar: (opciones) => solicitar('/api/v1/cpus', opciones),
  obtener: (id, opciones) => solicitar(`/api/v1/cpus/${id}`, opciones),
};