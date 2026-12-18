// src/components/Carrito/CarritoItem.jsx
import { useState } from "react";
import BookCover from "../BookCover/BookCover";
import SelectorCantidad from "./SelectorCantidad";
import { obtenerPrecioUnitario } from "../../utils/precios";

export default function CarritoItem({
  item,
  onEliminarItem,
  onRestarItem,
  onSumarItem,
}) {
  const cantidad = item.cantidad || 1;
  const unitario = obtenerPrecioUnitario(item);
  const importeLinea = `$${(unitario * cantidad).toFixed(2)}`;

  // true = se pulsó la papelera y se espera confirmación
  const [confirmando, setConfirmando] = useState(false);

  return (
    <li className="carrito-item">
      <BookCover
        book={item}
        mini
        className="carrito-miniatura"
        style={{
          backgroundColor: item.colorFondo || "#304938",
          color: item.colorTexto || "#F6F1E7",
        }}
      />

      <div className="carrito-item-info">
        <h3 className="carrito-item-titulo" title={item.titulo}>
          {item.titulo}
        </h3>
        <p className="carrito-item-autor">{item.autor}</p>
        <div className="carrito-item-meta">
          <SelectorCantidad
            cantidad={cantidad}
            titulo={item.titulo}
            onRestar={() => onRestarItem?.(item.id)}
            onSumar={() => onSumarItem?.(item)}
          />
          <span className="carrito-item-precio">
            {item.precio || importeLinea}
            {cantidad > 1 ? ` (${importeLinea})` : ""}
          </span>
        </div>
      </div>

      {confirmando ? (
        <div className="carrito-confirmar" role="group" aria-label="Confirmar eliminación">
          <span className="carrito-confirmar-texto">¿Eliminar?</span>
          <button
            type="button"
            className="carrito-confirmar-si"
            onClick={() => onEliminarItem?.(item.id)}
          >
            Sí
          </button>
          <button
            type="button"
            className="carrito-confirmar-no"
            onClick={() => setConfirmando(false)}
          >
            No
          </button>
        </div>
      ) : (
        <button
          type="button"
          className="carrito-eliminar-btn"
          onClick={() => setConfirmando(true)}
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
            aria-hidden="true"
          >
            <polyline points="3 6 5 6 21 6" />
            <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
            <path d="M10 11v6" />
            <path d="M14 11v6" />
            <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
          </svg>
        </button>
      )}
    </li>
  );
}
