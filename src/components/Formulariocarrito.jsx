import { useEffect } from "react";
import CarritoItem from "./CarritoItem";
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
              {items.map((item) => (
                <CarritoItem
                  key={item.id}
                  item={item}
                  onEliminarItem={onEliminarItem}
                />
              ))}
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