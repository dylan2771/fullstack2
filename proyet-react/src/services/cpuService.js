import { solicitar } from './api';

export const cpuService = {
  async listarCpus() {
    // Llama al endpoint de tu microservicio de CPUs
    return await solicitar('/cpus', { method: 'GET' });
  },

  async crearCpu(cpuData) {
    return await solicitar('/cpus', {
      method: 'POST',
      body: JSON.stringify(cpuData),
    });
  }
};