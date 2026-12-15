import { createContext, useContext, useRef, useState } from "react";
import { notificarMensaje } from "../utils/notificaciones";
import ordersData from "../data/orders.json";

const TiendaContext = createContext(null);

export function TiendaProvider({ children }) {
  const ultimoMensajeRef = useRef("");

  const [usuario, setUsuario] = useState(null);
  const [carrito, setCarrito] = useState([]);
  const [busqueda, setBusqueda] = useState("");
  const [carritoAbierto, setCarritoAbierto] = useState(false);

  const pedidosIniciales = Array.isArray(ordersData)
    ? ordersData
    : ordersData.orders ?? [];
  const [pedidos, setPedidos] = useState(pedidosIniciales);

  const agregarLibro = (libro) => {
    const precioNum =
      typeof libro.precioNumerico === "number"
        ? libro.precioNumerico
        : parseFloat(String(libro.precio ?? "0").replace(/[^0-9.]/g, "")) || 0;

    let nuevaCantidad = 1;

    setCarrito((prev) => {
      const existente = prev.find(
        (item) => String(item.id) === String(libro.id)
      );

      if (existente) {
        nuevaCantidad = (existente.cantidad || 1) + 1;
        return prev.map((item) =>
          String(item.id) === String(libro.id)
            ? {
                ...item,
                cantidad: nuevaCantidad,
                precioNumerico:
                  typeof item.precioNumerico === "number"
                    ? item.precioNumerico
                    : precioNum,
              }
            : item
        );
      }

      return [
        ...prev,
        {
          ...libro,
          precioNumerico: precioNum,
          cantidad: 1,
        },
      ];
    });

    if (ultimoMensajeRef.current) {
      ultimoMensajeRef.current = "";
    }

    notificarMensaje(
      "success",
      `«${libro.titulo}» añadido al carrito (Cant.: ${nuevaCantidad}).`,
      ultimoMensajeRef
    );
  };

  const eliminarItem = (idLibro) => {
    const eliminado = carrito.find(
      (item) => String(item.id) === String(idLibro)
    );

    setCarrito((prev) =>
      prev.filter((item) => String(item.id) !== String(idLibro))
    );

    if (ultimoMensajeRef.current) {
      ultimoMensajeRef.current = "";
    }

    notificarMensaje(
      "error",
      eliminado
        ? `Se eliminó «${eliminado.titulo}» del carrito.`
        : "Libro eliminado del carrito.",
      ultimoMensajeRef
    );
  };

  const completarPedido = (nuevoPedido) => {
    setPedidos((prev) => [nuevoPedido, ...prev]);
    setCarrito([]);

    if (ultimoMensajeRef.current) {
      ultimoMensajeRef.current = "";
    }

    notificarMensaje(
      "success",
      `Pedido ${nuevoPedido.id} registrado y carrito vaciado.`,
      ultimoMensajeRef
    );
  };

  const cerrarSesion = () => {
    setUsuario(null);

    if (ultimoMensajeRef.current) {
      ultimoMensajeRef.current = "";
    }

    notificarMensaje(
      "success",
      "Sesión cerrada correctamente.",
      ultimoMensajeRef
    );
  };

  const totalItems = carrito.reduce(
    (acc, item) => acc + (item.cantidad || 1),
    0
  );

  const value = {
    usuario,
    setUsuario,
    carrito,
    setCarrito,
    busqueda,
    setBusqueda,
    carritoAbierto,
    setCarritoAbierto,
    pedidos,
    agregarLibro,
    eliminarItem,
    completarPedido,
    cerrarSesion,
    totalItems,
  };

  return (
    <TiendaContext.Provider value={value}>{children}</TiendaContext.Provider>
  );
}

// Custom hook que consume TiendaContext mediante useContext
export function useTienda() {
  const context = useContext(TiendaContext);
  if (!context) {
    throw new Error("useTienda debe utilizarse dentro de un TiendaProvider");
  }
  return context;
}