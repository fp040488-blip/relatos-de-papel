/** Portada dibujada con los colores del libro (book.cover o colorFondo/colorTexto). `mini` para listas. */
export default function BookCover({ book, mini = false, style }) {
  if (!book) return null;

  const background =
    book.cover?.background ?? book.colorFondo ?? book.background ?? "#304938";
  const color =
    book.cover?.color ?? book.colorTexto ?? book.color ?? "#F6F1E7";

  const title = book.title ?? book.titulo ?? "";
  const genre = book.genre ?? book.categoria ?? "";

  const portadaStyle = {
    backgroundColor: background,
    color: color,
    ...style,
  };

  if (mini) {
    return (
      <div
        className="libro-portada rp-portada--mini"
        style={portadaStyle}
        aria-hidden="true"
      >
        <span className="portada-titulo">{title}</span>
      </div>
    );
  }

  return (
    <div
      className="libro-portada"
      style={portadaStyle}
      aria-hidden="true"
    >
      <h2 className="portada-titulo">{title}</h2>
      {genre && <span className="portada-categoria">{genre}</span>}
    </div>
  );
}