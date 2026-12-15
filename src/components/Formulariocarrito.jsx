import { useEffect } from "react";
import "../styles/carrito.css";

function CarritoDrawer({
  abierto = false,
  items = [],
  onCerrar,
  onEliminarItem,
  onProcederCheckout,
}) {
  useEffect(() => {
    if (!abierto) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        onCerrar?.();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [abierto, onCerrar]);

  if (!abierto) return null;

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onCerrar?.();
    }
  };

  const subtotal = items.reduce((acc, item) => {
    const unitario =
      typeof item.precioNumerico === "number"
        ? item.precioNumerico
        : parseFloat(String(item.precio ?? "0").replace(/[^0-9.]/g, "")) || 0;
    return acc + unitario * (item.cantidad || 1);
  }, 0);

  const total = subtotal;

  return (
    <div
      className="carrito-backdrop"
      onClick={handleBackdropClick}
      role="dialog"
      aria-modal="true"
      aria-label="Carrito de compras"
    >
      <aside className="carrito-panel">
        <div className="carrito-header">
          <div className="carrito-titulo-wrap">
            <h2 className="carrito-titulo">Tu carrito</h2>
            <span className="carrito-cantidad-badge">
              {items.reduce((acc, item) => acc + (item.cantidad || 1), 0)}
            </span>
          </div>

          <button
            type="button"
            className="carrito-cerrar-btn"
            onClick={onCerrar}
            aria-label="Cerrar carrito"
          >
            ×
          </button>
        </div>

        {items.length === 0 ? (
          <div className="carrito-vacio">
            <p className="carrito-vacio-texto">Tu carrito está vacío</p>
            <button
              type="button"
              className="btn-carrito-explorar"
              onClick={onCerrar}
            >
              Seguir explorando
            </button>
          </div>
        ) : (
          <>
            <ul className="carrito-lista">
              {items.map((item) => {
                const cantidad = item.cantidad || 1;
                const unitario =
                  typeof item.precioNumerico === "number"
                    ? item.precioNumerico
                    : parseFloat(String(item.precio ?? "0").replace(/[^0-9.]/g, "")) || 0;
                const importeLinea = `$${(unitario * cantidad).toFixed(2)}`;

                return (
                  <li key={item.id} className="carrito-item">
                    <div
                      className="carrito-miniatura"
                      style={{
                        backgroundColor: item.colorFondo || "#304938",
                        color: item.colorTexto || "#F6F1E7",
                      }}
                      aria-hidden="true"
                    >
                      <span>{item.titulo}</span>
                    </div>

                    <div className="carrito-item-info">
                      <h3 className="carrito-item-titulo" title={item.titulo}>
                        {item.titulo}
                      </h3>
                      <p className="carrito-item-autor">{item.autor}</p>
                      <div className="carrito-item-meta">
                        <span className="carrito-item-cantidad">
                          Cant.: {cantidad}
                        </span>
                        <span className="carrito-item-precio">
                          {item.precio || importeLinea}
                          {cantidad > 1 ? ` (${importeLinea})` : ""}
                        </span>
                      </div>
                    </div>

                    <button
                      type="button"
                      className="carrito-eliminar-btn"
                      onClick={() => onEliminarItem?.(item.id)}
                      aria-label={`Eliminar ${item.titulo} del carrito`}
                      title="Eliminar libro"
                    >
                      <svg
                        width="18"
                        height="18"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <polyline points="3 6 5 6 21 6" />
                        <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
                        <path d="M10 11v6" />
                        <path d="M14 11v6" />
                        <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
                      </svg>
                    </button>
                  </li>
                );
              })}
            </ul>

            <div className="carrito-footer">
              <div className="carrito-resumen-fila">
                <span>Subtotal</span>
                <span className="carrito-monto">${subtotal.toFixed(2)}</span>
              </div>

              <div className="carrito-resumen-fila">
                <span>Envío</span>
                <span className="carrito-envio-nota">Se calcula en el checkout</span>
              </div>

              <div className="carrito-resumen-fila carrito-total-fila">
                <span>Total</span>
                <span className="carrito-monto">${total.toFixed(2)}</span>
              </div>

              <div className="carrito-acciones">
                <button
                  type="button"
                  className="btn-carrito-checkout"
                  onClick={onProcederCheckout}
                >
                  Proceder al checkout
                </button>

                <button
                  type="button"
                  className="btn-carrito-seguir"
                  onClick={onCerrar}
                >
                  Seguir comprando
                </button>
              </div>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}

export default CarritoDrawer;