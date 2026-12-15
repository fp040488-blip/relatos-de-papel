import { useState } from "react";
import { useNavigate } from "react-router-dom";
import LibrosCatalogo from "./Libroscatalogo";
import FooterGenero from "./footerGenero";
import "../styles/sesion.css";
import { booksData as listalibros } from "../data/booksData";

const normalizarTexto = (texto = "") =>
  texto
    .toString()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();

function FormularioPrincipal({ busqueda = "" }) {
  const [avisoLibro, setAvisoLibro] = useState("");
  const [generoSeleccionado, setGeneroSeleccionado] = useState("Todos");
  const navigate = useNavigate();

  const rawLibros = Array.isArray(listalibros)
    ? listalibros
    : listalibros.books ?? [];

  const termino = normalizarTexto(busqueda);
  const generoFiltro = normalizarTexto(generoSeleccionado);

  const librosFiltrados = rawLibros.filter((item) => {
    const tituloItem = normalizarTexto(item.title ?? item.titulo);
    const generoItem = normalizarTexto(item.genre ?? item.genero);

    const coincideBusqueda = !termino || tituloItem.includes(termino);
    const coincideGenero =
      !generoFiltro ||
      generoFiltro === "todos" ||
      generoItem.includes(generoFiltro);

    return coincideBusqueda && coincideGenero;
  });

  const libros = librosFiltrados.map((item) => {
    const precioNum =
      typeof item.price === "number" ? item.price : Number(item.price) || 0;
    const precioFormateado =
      typeof item.price === "number" || !Number.isNaN(Number(item.price))
        ? `$${precioNum.toFixed(2)}`
        : "[PRECIO]";

    return {
      id: item.id,
      titulo: item.title ?? item.titulo,
      categoria: (item.genre ?? item.genero ?? "").toUpperCase(),
      autor: item.author ?? item.autor,
      precio: precioFormateado,
      precioNumerico: precioNum,
      colorFondo: item.cover?.background || "#304938",
      colorTexto: item.cover?.color || "#F6F1E7",
      raw: item,
    };
  });

  const handleSeleccionarLibro = (libro) => {
    setAvisoLibro(`Abriendo la vista de libro de «${libro.titulo}»`);
    navigate(`/libro/${libro.id}`);
  };

  return (
    <section className="container-fluid p-0 sesion-seccion">
      <div className="catalogo-header">
        <div>
          <h6 className="subtitulo-seccion alinear-izquierda mb-1">
            CATÁLOGO
          </h6>
          <h2 className="catalogo-titulo-principal alinear-izquierda">
            Libros para ti
          </h2>
        </div>
        <span className="catalogo-contador">
          {libros.length} {libros.length === 1 ? "libro" : "libros"}
        </span>
      </div>

      <FooterGenero
        generoActivo={generoSeleccionado}
        onSeleccionarGenero={setGeneroSeleccionado}
      />

      {avisoLibro && (
        <div className="aviso-vista-libro" role="status" aria-live="polite">
          <span>{avisoLibro}</span>
          <button
            type="button"
            className="aviso-cerrar"
            onClick={() => setAvisoLibro("")}
            aria-label="Cerrar aviso"
          >
            ×
          </button>
        </div>
      )}

      {libros.length === 0 ? (
        <p className="mt-4">
          No se encontraron libros
          {busqueda ? ` con el título «${busqueda}»` : ""}
          {generoSeleccionado !== "Todos" ? ` en el género «${generoSeleccionado}»` : ""}.
        </p>
      ) : (
        <div className="catalogo-grid sesion-fila">
          {libros.map((libro) => (
            <LibrosCatalogo
              key={libro.id}
              titulo={libro.titulo}
              categoria={libro.categoria}
              autor={libro.autor}
              precio={libro.precio}
              colorFondo={libro.colorFondo}
              colorTexto={libro.colorTexto}
              onSeleccionar={() => handleSeleccionarLibro(libro)}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default FormularioPrincipal;