
import { Mail } from 'lucide-react';
import '../styles/Hero.css';

function Hero() {
  return (
    <section className="hero container" id="inicio">
      <div className="hero-content">

        <div className="hero-profile">
          <div className="hero-avatar">
            <img src="/images/perfil.jpg" alt="Foto de perfil de Yazmín" />
          </div>

          <span className="hero-tag">
            <span className="hero-status"></span>
            Disponible para trabajar
          </span>
        </div>

        <h1>
          Hola, soy <span>Yazmin</span>
        </h1>

        <p className="hero-description">
          <strong> Técnica Universitaria en Programación</strong> orientada
           al desarrollo Frontend. Me interesa crear aplicaciones y sitios web modernos,
            funcionales y seguros, combinando mis conocimientos de programación con mi formación en Seguridad Informática.
        </p>

        <div className="hero-actions">
          <a
            href="https://mail.google.com/mail/?view=cm&fs=1&to=yazminloker3@gmail.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hero-button hero-button-primary"
          >
            Contáctame
          </a>

          <a
            href="https://www.linkedin.com/in/yazminloker/"
            target="_blank"
            rel="noreferrer"
            className="hero-button"
          >
            <svg
              viewBox="0 0 24 24"
              width="19"
              height="19"
              aria-hidden="true"
            >
              <rect width="24" height="24" rx="3" fill="#0A66C2" />
              <path
                fill="#FFFFFF"
                d="M5.3 8.5a1.8 1.8 0 1 0 0-3.6 1.8 1.8 0 0 0 0 3.6zM3.7 10h3.2v10H3.7V10zm5.2 0H12v1.4h.05c.43-.82 1.49-1.68 3.07-1.68 3.28 0 3.88 2.16 3.88 4.97V20h-3.2v-4.71c0-1.12-.02-2.57-1.58-2.57-1.59 0-1.83 1.24-1.83 2.51V20H8.9V10z"
              />
            </svg>
            Linkedin
          </a>

          <a
            href="https://github.com/YazminLoker"
            target="_blank"
            rel="noreferrer"
            className="hero-button"
          >
            <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true">
              <path d="M12 .297a12 12 0 0 0-3.793 23.383c.6.111.82-.26.82-.577v-2.234c-3.338.726-4.043-1.416-4.043-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.09-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.108-.776.418-1.305.762-1.605-2.665-.304-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.536-1.524.117-3.176 0 0 1.008-.323 3.301 1.23a11.5 11.5 0 0 1 6.007 0c2.291-1.553 3.297-1.23 3.297-1.23.655 1.652.243 2.873.12 3.176.77.84 1.233 1.91 1.233 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.216.694.825.576A12 12 0 0 0 12 .297z" />
            </svg>
            GitHub
          </a>
        </div>

      </div>
    </section>
  );
}

export default Hero;
