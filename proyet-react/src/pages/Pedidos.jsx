// src/pages/Pedidos.jsx
import { useState, useEffect } from 'react';
import { formatearCLP } from '../logica/formato';
import { solicitar } from '../services/api';

export function Pedidos({ pedidos = [], onEliminarPedido, usuario }) {
  const [listaPedidos, setListaPedidos] = useState(pedidos);
  const [cargando, setCargando] = useState(true);

  // Sincronizar pedidos con el backend a través del API Gateway
  useEffect(() => {
    const cargarPedidosBackend = async () => {
      if (!usuario) return;
      try {
        const data = await solicitar('/api/v1/builders'); // O el endpoint específico de pedidos si lo tienes
        if (Array.isArray(data) && data.length > 0) {
          setListaPedidos(data);
        } else {
          // Si el backend viene vacío, usamos los prop / localStorage
          setListaPedidos(pedidos);
        }
      } catch (err) {
        console.warn('Aviso: No se pudieron cargar pedidos del servidor, usando almacenamiento local:', err.message);
        setListaPedidos(pedidos);
      } finally {
        setCargando(false);
      }
    };

    cargarPedidosBackend();
  }, [usuario, pedidos]);

  const formatearMonto = (monto) => {
    if (typeof formatearCLP === 'function') {
      return formatearCLP(monto);
    }
    return `$${Number(monto || 0).toLocaleString('es-CL')}`;
  };

  if (!usuario) {
    return (
      <main className="container py-5 text-center">
        <div className="card p-5 bg-dark text-white border-secondary shadow-sm">
          <div className="fs-1 mb-2">🔒</div>
          <h3 className="fw-bold">Inicia sesión</h3>
          <p className="text-secondary mb-0">
            Debes iniciar sesión para ver tus cotizaciones y pedidos guardados.
          </p>
        </div>
      </main>
    );
  }

  const misPedidos = listaPedidos.filter((pedido) => (pedido.propietario || usuario.nombre) === usuario.nombre);

  return (
    <main className="container py-5 text-start">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h2 className="text-success fw-bold mb-1">📦 Pedidos de {usuario.nombre}</h2>
          <p className="text-secondary mb-0">Tus compras y ensambles confirmados sincronizados con el servidor.</p>
        </div>
        {cargando && <span className="text-info small">🔄 Sincronizando...</span>}
      </div>

      {misPedidos.length === 0 ? (
        <div className="card p-5 bg-dark text-white border-secondary shadow-sm text-center">
          <div className="fs-1 mb-2">📋</div>
          <h3 className="fw-bold">No tienes pedidos registrados, {usuario.nombre}</h3>
          <p className="text-secondary mb-0">
            Tus compras confirmadas aparecerán en esta sección.
          </p>
        </div>
      ) : (
        <div className="d-flex flex-column gap-4">
          {misPedidos.map((pedido) => (
            <div
              key={pedido.id || Math.random()}
              className="card bg-dark text-white border-secondary p-4 shadow-sm"
            >
              <div className="d-flex justify-content-between align-items-center border-bottom border-secondary pb-3 mb-3 flex-wrap gap-2">
                <div>
                  <span className="badge bg-success text-dark me-2 fw-bold fs-6">
                    {pedido.id || 'PED-01'}
                  </span>
                  <small className="text-secondary">{pedido.fecha || new Date().toLocaleDateString('es-CL')}</small>
                </div>
                <div className="d-flex align-items-center gap-3">
                  <span className="text-success fw-bold fs-5">
                    {formatearMonto(pedido.total || pedido.totalFinal || 0)}
                  </span>
                  <button
                    className="btn btn-outline-danger btn-sm fw-bold"
                    onClick={() =>
                      typeof onEliminarPedido === 'function' &&
                      onEliminarPedido(pedido.id)
                    }
                  >
                    🗑️ Eliminar
                  </button>
                </div>
              </div>

              <div className="row g-3">
                <div className="col-12 col-md-8">
                  <h6 className="text-secondary small mb-2">
                    Componentes Adquiridos:
                  </h6>
                  <ul className="list-group list-group-flush">
                    {pedido.items?.map((it, idx) => (
                      <li
                        key={it.id || idx}
                        className="list-group-item bg-transparent text-white border-0 p-0 mb-1 d-flex justify-content-between"
                      >
                        <span>
                          • {it.nombre}{' '}
                          <strong className="text-success">x{it.cantidad || 1}</strong>
                        </span>
                        <span className="text-secondary">
                          {formatearMonto((it.precio || 0) * (it.cantidad || 1))}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="col-12 col-md-4 border-start border-secondary ps-md-4">
                  <h6 className="text-secondary small mb-2">Detalle de Pago:</h6>
                  <p className="small mb-1 fw-bold">{pedido.metodoPago || 'Transferencia / Webpay'}</p>
                  <p className="small text-secondary mb-0">
                    Terminada en **** {pedido.ultimosDigitos || '8888'}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}