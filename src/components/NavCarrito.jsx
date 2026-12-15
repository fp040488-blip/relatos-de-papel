import { Link } from "react-router-dom";
import BotonCarrito from "../components/botoncarrito";
import { BookLogoIcon, SearchIcon } from "./Icons";
import "../styles/navbarCarrito.css";

function NavCarrito({
  totalItems = 0,
  busqueda = "",
  usuario = null,
  onBuscar,
  onAbrirCarrito,
  onIrPerfil,
}) {
  const handleChange = (e) => {
    if (onBuscar) onBuscar(e.target.value);
  };

  const inicialPerfil = (
    usuario?.nombre ??
    usuario?.name ??
    usuario?.email ??
    "R"
  )
    .toString()
    .trim()
    .charAt(0)
    .toUpperCase();

  return (
    <header className="topbar">
      <div className="topbar-inner">
        <Link to="/catalogo" className="brand-logo">
          <span className="brand-icon" aria-hidden="true">
            <BookLogoIcon width={24} height={24} />
          </span>
          <span className="brand-name">Relatos de Papel</span>
        </Link>

        <div className="search-box">
          <span className="search-icon" aria-hidden="true">
            <SearchIcon width={16} height={16} />
          </span>
          <input
            type="text"
            className="search-input"
            placeholder="Busca un libro por su título"
            value={busqueda}
            onChange={handleChange}
          />
        </div>

        <div className="topbar-actions">
          <button
            type="button"
            className="perfil-btn"
            onClick={onIrPerfil}
            title={usuario ? "Ir a mi perfil" : "Iniciar sesión"}
          >
            <span className="perfil-avatar">{inicialPerfil}</span>
            <span className="perfil-texto">
              {usuario ? "Mi perfil" : "Ingresar"}
            </span>
          </button>

          <BotonCarrito
            totalItems={totalItems}
            onAbrirCarrito={onAbrirCarrito}
          />
        </div>
      </div>
    </header>
  );
}

export default NavCarrito;