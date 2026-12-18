// src/components/Carrito/SelectorCantidad.jsx
// Botones − cantidad + para cambiar las unidades de un libro del carrito.
// El botón "−" se desactiva con 1 unidad: para quitar el libro se usa la papelera.
export default function SelectorCantidad({
  cantidad = 1,
  titulo = "",
  onRestar,
  onSumar,
}) {
  const esMinimo = cantidad <= 1;

  return (
    <div className="selector-cantidad" role="group" aria-label={`Cantidad de ${titulo}`}>
      <button
        type="button"
        className="selector-cantidad-btn"
        onClick={onRestar}
        disabled={esMinimo}
        aria-label={`Quitar una unidad de ${titulo}`}
        title={esMinimo ? "Usa la papelera para quitar el libro" : "Quitar una unidad"}
      >
        −
      </button>

      <span className="selector-cantidad-valor" aria-live="polite">
        {cantidad}
      </span>

      <button
        type="button"
        className="selector-cantidad-btn"
        onClick={onSumar}
        aria-label={`Añadir una unidad de ${titulo}`}
        title="Añadir una unidad"
      >
        +
      </button>
    </div>
  );
}
