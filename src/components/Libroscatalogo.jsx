import "../styles/libroscatalogo.css";

function LibrosCatalogo({
  titulo = "Mapas de la memoria",
  categoria = "ENSAYO",
  autor = "Autor de ejemplo",
  precio = "[PRECIO]",
  colorFondo = "#304938",
  colorTexto = "#F6F1E7",
  onSeleccionar,
}) {
  const handleAbrirLibro = () => {
    if (onSeleccionar) {
      onSeleccionar();
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      handleAbrirLibro();
    }
  };

  return (
    <article
      className="libro-card libro-clickeable"
      role="button"
      tabIndex={0}
      aria-label={`Ver detalles de ${titulo}`}
      onClick={handleAbrirLibro}
      onKeyDown={handleKeyDown}
    >
      <div
        className="libro-portada"
        style={{ backgroundColor: colorFondo, color: colorTexto }}
      >
        <h2 className="portada-titulo">{titulo}</h2>
        <span className="portada-categoria">{categoria}</span>
      </div>

      <div className="libro-info">
        <h3 className="libro-titulo" title={titulo}>
          {titulo}
        </h3>
        <p className="libro-autor">{autor}</p>
        <p className="libro-precio">{precio}</p>
      </div>
    </article>
  );
}

export default LibrosCatalogo;