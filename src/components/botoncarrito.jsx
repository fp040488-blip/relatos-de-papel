function botoncarrito({ totalItems = 0, onAbrirCarrito }) {
  return (
    <button
      type="button"
      className="carrito-pill"
      onClick={onAbrirCarrito}
      aria-label={`Abrir carrito, ${totalItems} libros`}
    >
      <span className="carrito-icon" aria-hidden="true">
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
        >
          <path d="M6 7h12l-1 13H7L6 7z" />
          <path d="M9 7V5a3 3 0 0 1 6 0v2" />
        </svg>
      </span>
      <span>Carrito</span>
      <span className="carrito-badge">{totalItems}</span>
    </button>
  );
}

export default botoncarrito;