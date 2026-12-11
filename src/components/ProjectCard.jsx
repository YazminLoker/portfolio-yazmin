
import { ExternalLink } from 'lucide-react';

function ProjectCard({ title, description, image, technologies, url, github }) {
  return (
    <article className="project-card">
      <a
        href={url}
        target="_blank"
        rel="noreferrer"
        className="project-image"
        aria-label={`Visitar ${title}`}
      >
        <img src={image} alt={`Vista previa de ${title}`} />
      </a>

      <div className="project-info">
        <h3>{title}</h3>
        <p>{description}</p>

        <div className="project-technologies">
          {technologies.map((technology) => (
            <span key={technology}>{technology}</span>
          ))}
        </div>

        <div className="project-actions">
          {github && (
            <a href={github} target="_blank" rel="noreferrer">
            <svg
                viewBox="0 0 24 24"
                width="16"
                height="16"
                fill="currentColor"
                aria-hidden="true"
            >
                <path d="M12 .297a12 12 0 0 0-3.793 23.383c.6.111.82-.26.82-.577v-2.234c-3.338.726-4.043-1.416-4.043-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.09-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.108-.776.418-1.305.762-1.605-2.665-.304-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.536-1.524.117-3.176 0 0 1.008-.323 3.301 1.23a11.5 11.5 0 0 1 6.007 0c2.291-1.553 3.297-1.23 3.297-1.23.655 1.652.243 2.873.12 3.176.77.84 1.233 1.91 1.233 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.216.694.825.576A12 12 0 0 0 12 .297z" />
            </svg>       
             Code
            </a>
          )}
        {url && (
          <a href={url} target="_blank" rel="noreferrer">
            <ExternalLink size={16} />
            Vista previa
          </a>
        )}
        </div>
      </div>
    </article>
  );
}

export default ProjectCard;
