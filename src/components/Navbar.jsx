
import { useCallback, useEffect, useState } from 'react';
import { Sun, Moon, Monitor, ChevronDown, Download } from 'lucide-react';

import '../styles/Navbar.css';

function Navbar() {
  const [theme, setTheme] = useState('dark');
  const [themeMenuOpen, setThemeMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  const applyTheme = useCallback((selectedTheme) => {
    setTheme(selectedTheme);
    localStorage.setItem('theme', selectedTheme);

    const isDark =
      selectedTheme === 'dark' ||
      (selectedTheme === 'system' &&
        window.matchMedia('(prefers-color-scheme: dark)').matches);

    document.documentElement.dataset.theme = isDark ? 'dark' : 'light';
  }, []);

  useEffect(() => {
    const savedTheme = localStorage.getItem('theme') || 'dark';
    applyTheme(savedTheme);

    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const sections = ['proyectos', 'sobre-mi'];
      let currentSection = '';

      sections.forEach((sectionId) => {
        const section = document.getElementById(sectionId);

        if (section && section.getBoundingClientRect().top <= 160) {
          currentSection = sectionId;
        }
      });

      setActiveSection(currentSection);
    };

    handleScroll();

    window.addEventListener('scroll', handleScroll);

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [applyTheme]);

  const themeOptions = [
    { value: 'light', label: 'Claro', icon: Sun },
    { value: 'dark', label: 'Oscuro', icon: Moon },
    { value: 'system', label: 'Sistema', icon: Monitor },
  ];

  const CurrentThemeIcon =
    themeOptions.find((option) => option.value === theme)?.icon || Sun;

  return (
    <header className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}>
      <nav className="navbar-container" aria-label="Navegación principal">

        <a
          href="#proyectos"
          className={`navbar-link ${activeSection === 'proyectos' ? 'navbar-link-active' : ''}`}
        >
          Proyectos
        </a>

        <a
          href="#sobre-mi"
          className={`navbar-link ${activeSection === 'sobre-mi' ? 'navbar-link-active' : ''}`}
        >
          Sobre mí
        </a>

        <a
          href="/cv/CV_YAZMIN_LOKER.pdf"
          className="navbar-link navbar-cv"
          download
        >
          CV <Download size={14} strokeWidth={2} />
        </a>

        <div className="navbar-theme">
          <button
            className="theme-button"
            onClick={() => setThemeMenuOpen(!themeMenuOpen)}
            aria-label="Cambiar tema"
            aria-expanded={themeMenuOpen}
          >
            <CurrentThemeIcon size={17} />
            <ChevronDown size={13} />
          </button>

          {themeMenuOpen && (
            <div className="theme-menu">
              {themeOptions.map((option) => {
                const Icon = option.icon;

                return (
                  <button
                    key={option.value}
                    className={`theme-option ${
                      theme === option.value ? 'theme-option-active' : ''
                    }`}
                    onClick={() => {
                      applyTheme(option.value);
                      setThemeMenuOpen(false);
                    }}
                  >
                    <Icon size={16} />
                    <span>{option.label}</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>

      </nav>
    </header>
  );
}

export default Navbar;
