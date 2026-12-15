import { useParams, useNavigate } from "react-router-dom";
import { useTienda } from "../context/TiendaContext";
import "../styles/libroscatalogo.css";
import { booksData as listalibros } from "../data/booksData";

function VistaLibro() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { carrito, agregarLibro } = useTienda();

  const rawLibros = Array.isArray(listalibros)
    ? listalibros
    : listalibros.books ?? [];

  const libro = rawLibros.find((item) => String(item.id) === String(id));

  if (!libro) {
    return (
      <section className="container py-5">
        <h2 style={{ fontFamily: "Lora, serif" }}>Libro no encontrado</h2>
        <button
          type="button"
          className="btn-catalogo btn-secundario mt-3"
          style={{ maxWidth: "220px" }}
          onClick={() => navigate("/catalogo")}
        >
          Volver al catálogo
        </button>
      </section>
    );
  }

  const precioNum =
    typeof libro.price === "number" ? libro.price : Number(libro.price) || 0;
  const precioFormateado = `$${precioNum.toFixed(2)}`;
  const enCarrito = carrito.find((item) => String(item.id) === String(libro.id));
  const descripcion = libro.description || libro.descripcion || libro.synopsis;

  const libroParaCarrito = {
    id: libro.id,
    titulo: libro.title,
    autor: libro.author,
    precio: precioFormateado,
    precioNumerico: precioNum,
    colorFondo: libro.cover?.background || "#304938",
    colorTexto: libro.cover?.color || "#F6F1E7",
  };

  return (
    <section className="container py-5">
      <button
        type="button"
        className="btn btn-link text-decoration-none p-0 mb-4"
        style={{ color: "#5c5e5b" }}
        onClick={() => navigate("/catalogo")}
      >
        ← Volver al catálogo
      </button>

      <div className="row g-5 align-items-start">
        <div className="col-12 col-md-4 col-lg-3 d-flex justify-content-center justify-content-md-start">
          <div
            className="libro-portada"
            style={{
              backgroundColor: libroParaCarrito.colorFondo,
              color: libroParaCarrito.colorTexto,
              width: "100%",
              maxWidth: "230px",
              minHeight: "310px",
              padding: "1.25rem",
            }}
          >
            <h2 className="portada-titulo fs-5">{libro.title}</h2>
            <span className="portada-categoria">
              {(libro.genre || "").toUpperCase()}
            </span>
          </div>
        </div>

        <div className="col-12 col-md-8 col-lg-9">
          <span
            className="text-uppercase small fw-semibold"
            style={{ color: "#b04b24" }}
          >
            {libro.genre}
          </span>
          <h1 className="mt-1" style={{ fontFamily: "Lora, serif" }}>
            {libro.title}
          </h1>
          <p className="text-muted fs-5">{libro.author}</p>
          <p className="fs-4 fw-bold my-3">{precioFormateado}</p>

          {descripcion && <p className="mb-4">{descripcion}</p>}

          <ul className="list-unstyled small text-muted mb-4">
            {libro.publisher && (
              <li>
                <strong>Editorial:</strong> {libro.publisher}
              </li>
            )}
            {libro.year && (
              <li>
                <strong>Año:</strong> {libro.year}
              </li>
            )}
            {libro.pages && (
              <li>
                <strong>Páginas:</strong> {libro.pages}
              </li>
            )}
            {libro.isbn && (
              <li>
                <strong>ISBN:</strong> {libro.isbn}
              </li>
            )}
          </ul>

          <button
            type="button"
            className="btn-catalogo btn-primario"
            style={{ maxWidth: "280px" }}
            onClick={() => agregarLibro(libroParaCarrito)}
          >
            {enCarrito
              ? `Añadir otro (${enCarrito.cantidad} en carrito)`
              : "Añadir al carrito"}
          </button>
        </div>
      </div>
    </section>
  );
}

export default VistaLibro;
