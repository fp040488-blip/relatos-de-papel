import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
  useLocation,
  useNavigate,
} from "react-router-dom";

import { TiendaProvider, useTienda } from "./context/TiendaContext";
import FormularioLanding from "./components/FormularioLanding";
import FormularioInicioSesion from "./components/FormularioInicioSesion";
import FormularioPrincipal from "./components/FormularioPrincipal";
import VistaLibro from "./components/VistaLibro";
import VistaCheckout from "./components/VistaCheckout";
import VistaPerfil from "./components/VistaPerfil";
import NavCarrito from "./components/NavCarrito";
import Formulariocarrito from "./components/Formulariocarrito";
import { notificarMensaje } from "./utils/notificaciones";
import { useRef } from "react";

function RutaProtegida({ children }) {
  const { usuario } = useTienda();
  const location = useLocation();

  if (!usuario) {
    return (
      <Navigate
        to="/login"
        state={{ from: location.pathname }}
        replace
      />
    );
  }

  return children;
}

function LayoutApp() {
  const location = useLocation();
  const navigate = useNavigate();
  const ultimoMensajeRef = useRef("");

  const {
    usuario,
    setUsuario,
    carrito,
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
  } = useTienda();

  const handleProcederCheckout = () => {
    if (carrito.length === 0) {
      if (ultimoMensajeRef.current) {
        ultimoMensajeRef.current = "";
      }

      notificarMensaje(
        "error",
        "Tu carrito está vacío. Agrega un libro antes de continuar.",
        ultimoMensajeRef
      );
      return;
    }

    setCarritoAbierto(false);
    navigate("/checkout");
  };

  const mostrarNavYCarrito =
    location.pathname === "/catalogo" ||
    location.pathname.startsWith("/libro/");

  return (
    <>
      {mostrarNavYCarrito && (
        <NavCarrito
          totalItems={totalItems}
          busqueda={busqueda}
          usuario={usuario}
          onBuscar={setBusqueda}
          onAbrirCarrito={() => setCarritoAbierto(true)}
          onIrPerfil={() => navigate(usuario ? "/perfil" : "/login")}
        />
      )}

      <Routes>
        <Route
          path="/"
          element={<FormularioLanding onBuscar={setBusqueda} />}
        />

        <Route
          path="/login"
          element={<FormularioInicioSesion onLogin={setUsuario} />}
        />

        <Route
          path="/catalogo"
          element={
            <FormularioPrincipal
              carrito={carrito}
              busqueda={busqueda}
            />
          }
        />

        <Route
          path="/libro/:id"
          element={
            <VistaLibro
              carrito={carrito}
              onAgregarLibro={agregarLibro}
            />
          }
        />

        <Route
          path="/checkout"
          element={
            <RutaProtegida>
              <VistaCheckout
                usuario={usuario}
                carrito={carrito}
                onCompletarPedido={completarPedido}
              />
            </RutaProtegida>
          }
        />

        <Route
          path="/perfil"
          element={
            <RutaProtegida>
              <VistaPerfil
                usuario={usuario}
                pedidos={pedidos}
                onLogout={cerrarSesion}
              />
            </RutaProtegida>
          }
        />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      {mostrarNavYCarrito && (
        <Formulariocarrito
          abierto={carritoAbierto}
          items={carrito}
          onCerrar={() => setCarritoAbierto(false)}
          onEliminarItem={eliminarItem}
          onProcederCheckout={handleProcederCheckout}
        />
      )}
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <TiendaProvider>
        <LayoutApp />
      </TiendaProvider>
    </BrowserRouter>
  );
}

export default App;