
import { Mail } from 'lucide-react';
import '../styles/Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-top">
          <div className="footer-brand">
            <h3>Yazmin Loker</h3>
            <p>Técnica Universitaria en Programación</p>
          </div>

          <div className="footer-links">
            <a
              href="https://github.com/YazminLoker"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>

            <a
              href="https://www.linkedin.com/in/yazminloker/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>

            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=yazminloker3@gmail.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Mail size={16} />
              Contacto
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Yazmin Loker. Todos los derechos reservados.</p>
          <a href="#inicio">Volver arriba ↑</a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
