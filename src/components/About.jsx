
import '../styles/About.css';

function About() {
  return (
    <section className="about container">
        <h2 id="sobre-mi">
            <span className="section-icon">♡</span>
            Sobre mi
        </h2>

      <div className="about-layout">
        <div className="about-content">
          <p>
            Me llamo <strong>Yazmin Loker</strong> y me apasiona la tecnología,
            la innovación y el aprendizaje constante. Antes de adentrarme en
            el mundo de la programación, estudié <strong>Seguridad Informática</strong>,
            una experiencia que despertó aún más mi interés por el mundo tecnológico.
          </p>

          <p>
            Actualmente, continúo capacitándome en <strong>desarrollo web</strong> para
             crear sitios y soluciones digitales que combinen
            <strong> diseño, funcionalidad y buenas experiencias de usuario.</strong>
          </p>

          <p>
            Mi objetivo es <strong>seguir creciendo profesionalmente</strong>,
            sumar nuevos conocimientos y aprender junto a un equipo de trabajo,
            aportando mis habilidades y desarrollándome dentro de una empresa.
          </p>
        </div>

        <div className="about-image">
          <img src="/images/about.jpg" alt="Yazmin Loker" />
        </div>
      </div>
    </section>
  );
}

export default About;
