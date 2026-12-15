import { useState } from "react";

/** Botón de ejemplo con ícono, texto y contador dinámico */
export default function botoncarrito({ onAbrirCarrito = () => {} }) {
  const [cantidadLibros, setCantidadLibros] = useState(2);

  const manejarClick = () => {
    setCantidadLibros((prev) => prev + 1);
    onAbrirCarrito();
  };

  return (
    <button
      type="button"
      className="btn rp-btn-carrito"
      onClick={manejarClick}
      aria-label={`Abrir carrito, ${cantidadLibros} libros`}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="18"
        height="18"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
        <line x1="3" y1="6" x2="21" y2="6" />
        <path d="M16 10a4 4 0 0 1-8 0" />
      </svg>
      <span>Carrito</span>
      <span className="rp-contador">{cantidadLibros}</span>
    </button>
  );
}
