import { useState } from "react";
import { useNavigate } from "react-router-dom";
import BookCover from "./BookCover";

function FormularioLanding({ onBuscar = () => {} }) {
  const [termino, setTermino] = useState("");
  const navigate = useNavigate();

  const manejarBusqueda = (e) => {
    e.preventDefault();
    onBuscar(termino.trim());
    navigate("/catalogo");
  };

  const irACatalogo = (e, filtro = "") => {
    e.preventDefault();
    onBuscar(filtro);
    navigate("/catalogo");
  };

  const irDirectoACatalogo = () => navigate("/catalogo");

  const manejarTecla = (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      navigate("/catalogo");
    }
  };

  return (
    <section className="container-fluid p-0 landing-libros landing-full-height">
      <div className="row g-0 landing-full-height">
        {/* Columna izquierda */}
        <div className="col-lg-6 portada-crema d-flex justify-content-center align-items-center p-4 p-md-5">
          <div className="w-100 contenido-introduccion">
            <h6 className="subtitulo-seccion tamano-2 alinear-izquierda mb-2">
              LIBRERÍA ONLINE - ENVÍOS A TODO EL PAÍS
            </h6>

            <h1 className="titulo-seccion tamano-6 alinear-izquierda mb-3">
              Cada libro guarda una historia que te está esperando.
            </h1>

            <p className="text-muted tamano-2 alinear-izquierda mb-4">
              Descubre novelas, ensayos, poesía y literatura infantil seleccionados
              por lectores apasionados. Compra en minutos y recíbelos en tu puerta.
            </p>

            <form className="w-100" onSubmit={manejarBusqueda}>
              <div className="d-flex align-items-center gap-2 mb-3 buscador-fila">
                <input
                  type="text"
                  className="form-control input-papel flex-grow-1"
                  id="txt_buscar"
                  placeholder="Busca por título, autor o ISBN"
                  value={termino}
                  onChange={(e) => setTermino(e.target.value)}
                />

                <button
                  type="submit"
                  className="btn btn-secundario flex-shrink-0"
                >
                  Buscar
                </button>
              </div>

              <p className="alinear-izquierda tamano-1 populares-links mb-0">
                Populares:{" "}
                <a href="#catalogo" onClick={(e) => irACatalogo(e, "")}>
                  Ver catálogo
                </a>{" "}
                <a href="#novelas" onClick={(e) => irACatalogo(e, "río")}>
                  El río
                </a>{" "}
                <a href="#ensayos" onClick={(e) => irACatalogo(e, "mapas")}>
                  Mapas
                </a>
              </p>
            </form>
          </div>
        </div>

        {/* Columna derecha: libros centrados verticalmente y alineados abajo entre sí */}
        <div className="col-lg-6 portada-crema d-flex flex-column justify-content-center align-items-center p-4 p-md-5">
          <div className="estante-libros">
            <div
              role="button"
              tabIndex={0}
              style={{ cursor: "pointer" }}
              onClick={irDirectoACatalogo}
              onKeyDown={manejarTecla}
            >
              <BookCover
                className="portada-izq"
                book={{
                  title: (
                    <>
                      El río que
                      <br />
                      no dormía
                    </>
                  ),
                  genre: "NOVELA",
                  colorFondo: "#243b2c",
                  colorTexto: "#142219",
                }}
              />
            </div>

            <div
              role="button"
              tabIndex={0}
              style={{ cursor: "pointer" }}
              onClick={irDirectoACatalogo}
              onKeyDown={manejarTecla}
            >
              <BookCover
                symbol
                className="portada-centro"
                book={{
                  title: (
                    <>
                      Mapas de
                      <br />
                      la memoria
                    </>
                  ),
                  genre: "ENSAYO",
                  colorFondo: "#b84a27",
                  colorTexto: "#2b120a",
                }}
              />
            </div>

            <div
              role="button"
              tabIndex={0}
              style={{ cursor: "pointer" }}
              onClick={irDirectoACatalogo}
              onKeyDown={manejarTecla}
            >
              <BookCover
                className="portada-der"
                book={{
                  title: (
                    <>
                      Versos de
                      <br />
                      lluvia
                    </>
                  ),
                  genre: "POESÍA",
                  colorFondo: "#e2be58",
                  colorTexto: "#2e2409",
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default FormularioLanding;