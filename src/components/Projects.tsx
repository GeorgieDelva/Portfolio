import { Container, Card, Badge } from 'react-bootstrap';
import { useRef } from 'react';

const Projects = () => {
  const scrollRef = useRef<HTMLDivElement>(null);

  const projects = [
    {
      title: 'Plateforme de messagerie en ligne',
      company: 'World Voice Group',
      technologies: ['WinDesign', 'Modelio'],
      color: '#967BB6',
      icon: 'bi-chat-heart-fill',
      tasks: ['Retro-ingénierie', 'Retro-conception', 'Élaboration doc']
    },
    {
      title: 'App Mobile Distribution Digitale',
      company: 'World Voice Group',
      technologies: ['Flutter'],
      color: '#FF69B4',
      icon: 'bi-phone-fill',
      tasks: ['Vues Android/IOS', 'Refactoring', 'API']
    },
    {
      title: 'App Web Distribution Digitale',
      company: 'World Voice Group',
      technologies: ['Laravel', 'PHP'],
      color: '#967BB6',
      icon: 'bi-cart-check-fill',
      tasks: ['Implémentation des vues', 'Intégration des API']
    },
    {
      title: 'Recherche d’emploi & Vente',
      company: 'World Voice Group',
      link: 'https://www.womentech.net/',
      technologies: ['Laravel'],
      color: '#FF69B4',
      icon: 'bi-briefcase-fill',
      tasks: ['Logique métier', 'Vues', 'Intégration API']
    },
    {
      title: 'App Web de Facturation en ligne',
      company: 'World Voice Group',
      technologies: ['React Js', 'Jakarta EE'],
      color: '#967BB6',
      icon: 'bi-receipt-cutoff',
      tasks: ['Contrôleurs métier', 'Vues React Js', 'API React Js']
    },
    {
      title: 'COREBANKING Mobile & Web',
      company: 'World Voice Group',
      technologies: ['Flutter', 'React JS', 'Spring Boot'],
      color: '#FF69B4',
      icon: 'bi-bank2',
      tasks: ['Conception maquettes', 'Vues Mobile/Web', 'API']
    },
    {
      title: 'Création de Devis en ligne',
      company: 'World Voice Group',
      technologies: ['React JS', 'Laravel'],
      color: '#967BB6',
      icon: 'bi-calculator-fill',
      tasks: ['Implémentation des vues du projet']
    },
    {
      title: 'Planification Emploi de Temps',
      company: 'World Voice Group',
      technologies: ['Spring Boot'],
      color: '#FF69B4',
      icon: 'bi-calendar-event-fill',
      tasks: ['Implémentation vues', 'Logique métier', 'API']
    }
  ];

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollTo = direction === 'left' 
        ? scrollLeft - clientWidth 
        : scrollLeft + clientWidth;
      
      scrollRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  return (
    <section id="projects" className="py-5 bg-white position-relative">
      <Container>
        <div className="d-flex justify-content-between align-items-end mb-5">
          <div>
            <h2 className="section-title text-start mb-0">Mes Réalisations</h2>
            <p className="text-muted mt-3 mb-0">Un aperçu complet de mon expertise technique.</p>
          </div>
          <div className="d-flex gap-2">
            <button 
              onClick={() => scroll('left')}
              className="btn btn-outline-custom rounded-circle p-0 d-flex align-items-center justify-content-center"
              style={{ width: '45px', height: '45px' }}
            >
              <i className="bi bi-chevron-left"></i>
            </button>
            <button 
              onClick={() => scroll('right')}
              className="btn btn-custom rounded-circle p-0 d-flex align-items-center justify-content-center"
              style={{ width: '45px', height: '45px' }}
            >
              <i className="bi bi-chevron-right"></i>
            </button>
          </div>
        </div>

        <div 
          ref={scrollRef}
          className="d-flex gap-4 overflow-hidden pb-4"
          style={{ scrollSnapType: 'x mandatory' }}
        >
          {projects.map((project, index) => (
            <div 
              key={index} 
              style={{ minWidth: '350px', scrollSnapAlign: 'start' }}
              className="flex-shrink-0"
            >
              <Card className="custom-card h-100 border-0 shadow-lg overflow-hidden">
                <div 
                  className="d-flex align-items-center justify-content-center" 
                  style={{ height: '160px', background: 'rgba(150, 123, 182, 0.1)' }}
                >
                  <i className={`bi ${project.icon}`} style={{ fontSize: '5rem', color: project.color }}></i>
                </div>
                <Card.Body className="p-4">
                  <h5 className="fw-bold mb-3" style={{ color: project.color, minHeight: '3rem' }}>{project.title}</h5>
                  <div className="mb-3 d-flex flex-wrap gap-1">
                    {project.technologies.map((tech, tIndex) => (
                      <Badge key={tIndex} bg="light" text="dark" className="small border">{tech}</Badge>
                    ))}
                  </div>
                  <ul className="small text-muted ps-3 mb-4">
                    {project.tasks.map((task, taskIndex) => (
                      <li key={taskIndex}>{task}</li>
                    ))}
                  </ul>
                  {project.link && (
                    <a href={project.link} target="_blank" rel="noopener noreferrer" 
                       className="btn btn-sm btn-outline-custom w-100 mt-auto">
                      Voir en ligne <i className="bi bi-box-arrow-up-right ms-1"></i>
                    </a>
                  )}
                </Card.Body>
              </Card>
            </div>
          ))}
        </div>
      </Container>

      <style>
        {`
          #projects .section-title::after {
            left: 0;
            transform: none;
          }
          .custom-card {
            display: flex;
            flex-direction: column;
          }
          #projects .d-flex.overflow-hidden::-webkit-scrollbar {
            display: none;
          }
          #projects .d-flex.overflow-hidden {
            -ms-overflow-style: none;
            scrollbar-width: none;
          }
        `}
      </style>
    </section>
  );
};

export default Projects;
