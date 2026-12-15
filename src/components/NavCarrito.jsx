import { Link } from "react-router-dom";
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
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
            >
              <path d="M2 5.5C4.5 4.5 9.5 4.5 12 6.5V19.5C9.5 17.5 4.5 17.5 2 18.5V5.5Z" />
              <path d="M22 5.5C19.5 4.5 14.5 4.5 12 6.5V19.5C14.5 17.5 19.5 17.5 22 18.5V5.5Z" />
            </svg>
          </span>
          <span className="brand-name">Relatos de Papel</span>
        </Link>

        <div className="search-box">
          <span className="search-icon" aria-hidden="true">
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="M21 21l-4.35-4.35" />
            </svg>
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

          <button
            type="button"
            className="carrito-pill"
            onClick={onAbrirCarrito}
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
        </div>
      </div>
    </header>
  );
}

export default NavCarrito;