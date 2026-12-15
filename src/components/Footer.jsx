import "./Footer.css";

export default function Footer() {
  return (
    <footer className="rp-footer">
      <div className="rp-contenedor rp-footer__fila">
        <div className="rp-pila rp-pila--sm">
          <span className="rp-footer__marca">Relatos de Papel</span>
          <p className="rp-texto-secundario">
            © 2026 Relatos de Papel. Todos los derechos reservados.
          </p>
        </div>
        <nav className="rp-footer__enlaces" aria-label="Enlaces de ayuda">
          <a href="#ayuda">Ayuda</a>
          <a href="#envios">Envíos y devoluciones</a>
          <a href="#terminos">Términos</a>
          <a href="#contacto">Contacto</a>
        </nav>
      </div>
    </footer>
  );
}