
import ProjectCard from './ProjectCard';
import '../styles/Projects.css';

function Projects() {
  const projects = [
    {
      title: 'VUXEL',
      description:
        'Diseñé y desarrollé desde cero el sitio web de VUXEL, mi estudio independiente, para presentar mis servicios de diseño y desarrollo web, mostrar mis proyectos y ofrecer soluciones digitales a medida.',
      image: '/images/vuxel.png',
      technologies: ['React', 'Vite', 'JavaScript', 'CSS' , 'HTML' , 'OGL'],
      url: 'https://vuxel.com.ar',
    },
    {
      title: 'Análisis de Datos de Spotify',
      description:
        'Desarrollé un análisis exploratorio de datos sobre un dataset de Spotify con 114.000 canciones. Utilicé Python para limpiar y transformar los datos, analizar características musicales y estudiar su relación con la popularidad de las canciones. El proyecto incluye análisis estadístico y visualizaciones para interpretar los resultados y obtener conclusiones.',
      image: '/images/Spotify.png',
      technologies: ['Jupyter Notebook', 'Python','Pandas', 'Numpy', 'Matplotlib', 'Seaborn'],
      github: 'https://github.com/YazminLoker/Analisis-de-datos-spotify.git'
    },
    {
      title: 'LandaPack',
      description:
        'Diseñé y desarrollé el sitio web de LandaPack para presentar sus servicios de logística y transporte, organizar su oferta de traslados, eventos y gestiones, y facilitar el contacto con potenciales clientes.',
      image: '/images/landapack.png',
      technologies: ['React', 'Vite', 'Three.js' , 'HTML' , 'CSS', 'JavaScript'],
      url: 'https://landapack.com.ar',
    },
    {
      title: 'ANANDA Centro Holístico',
      description:
        'Diseñé y desarrollé el sitio web de ANANDA para presentar sus terapias y actividades, comunicar la propuesta del centro holístico y facilitar el acceso a la información y el contacto con potenciales clientes.',
      image: '/images/ananda.png',
      technologies: ['Angular','HTML5', 'CSS3', 'TypeScript' , 'RxJS'],
      url: 'https://xn--anandacentroholstico-34b.com.ar',
    },
    {
      title: 'Sistema de Gestión de Eventos',
      description:
        'Diseñé y desarrollé desde cero una plataforma de reservas online para salones de eventos, que permite a los clientes consultar fechas y horarios disponibles y realizar solicitudes de reserva. Incluye un panel administrativo para gestionar turnos, disponibilidad y reservas desde un mismo lugar.',
      image: '/images/salonesperanza.png',
      technologies: ['HTML', 'CSS','SQLite', 'JavaScript', 'Cloudflare D1', 'Web Crypto API'],
      url: 'https://salon-esperanza.pages.dev',
      github: 'https://github.com/YazminLoker/salon-esperanza.git'
    },
    {
      title: 'Conectar San José',
      description:
        'Desarrollé junto a mi equipo una plataforma web para la Municipalidad de San José (Entre Ríos), como Trabajo Final Integrador de la carrera. El sistema centraliza la difusión de actividades, servicios, información turística y recursos de la ciudad, e incorpora un panel administrativo para gestionar los contenidos. Implementé funcionalidades de autenticación y protección de acceso mediante JWT y Spring Security.',
      image: '/images/conectar.png',
      technologies: ['Angular', 'TypeScript', 'Bootstrap', 'Java21' , 'Spring Boot', 'JWT', 'JPA / Hibernate', 'Maven', 'Spring Security', 'PostgreSQL'],
      url: 'https://conectar-sj.vercel.app/',
      github: 'https://github.com/YazminLoker/Conectar-San-Jose.git'
    },
  ];

  return (
    <section className="projects container">
        <h2 id="proyectos">
            <span className="section-icon">{"</>"}</span>
            Proyectos
        </h2>

      <div className="projects-grid">
        {projects.map((project) => (
          <ProjectCard key={project.title} {...project} />
        ))}
      </div>
    </section>
  );
}

export default Projects;
