import { Container, Row, Col, Card } from 'react-bootstrap';

const Experience = () => {
  const experiences = [
    {
      period: 'Depuis 2022',
      role: 'DÉVOLOPPEUSE WEB ET MOBILE',
      company: 'World Voice Group',
      icon: 'bi-rocket-takeoff-fill',
      color: '#967BB6'
    },
    {
      period: '2021 (2 mois)',
      role: 'STAGIAIRE DÉVELOPPEMENT',
      company: 'Novazen',
      icon: 'bi-code-square',
      color: '#FF69B4'
    },
    {
      period: '2021 (1 mois)',
      role: 'STAGIAIRE DÉVELOPPEMENT',
      company: 'Novazen',
      icon: 'bi-palette-fill',
      color: '#967BB6'
    },
    {
      period: '2017',
      role: 'STAGIAIRE MAINTENANCE',
      company: 'Global Consulting SI',
      icon: 'bi-tools',
      color: '#FF69B4'
    }
  ];

  return (
    <section id="experience" className="py-5 bg-light">
      <Container>
        <h2 className="section-title">Parcours Professionnel</h2>
        <div className="position-relative mt-5">
          {/* Timeline Line */}
          <div className="position-absolute start-50 translate-middle-x d-none d-md-block" 
               style={{ width: '4px', height: '100%', background: 'linear-gradient(to bottom, #967BB6, #FFB6C1)', top: 0 }}></div>
          
          {experiences.map((exp, index) => (
            <Row key={index} className={`mb-5 align-items-center ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}>
              <Col md={5} className={`fade-in-up ${index % 2 === 0 ? 'text-md-end' : 'text-md-start'}`}>
                <Card className="custom-card border-0 shadow-sm p-4">
                  <h5 className="fw-bold mb-1" style={{ color: exp.color }}>{exp.role}</h5>
                  <h6 className="text-muted mb-3">{exp.company}</h6>
                  <p className="mb-0 small text-muted">
                    Contribution active aux projets technologiques majeurs de l'entreprise.
                  </p>
                </Card>
              </Col>
              <Col md={2} className="text-center position-relative d-none d-md-block">
                <div className="rounded-circle shadow-lg bg-white d-flex align-items-center justify-content-center mx-auto" 
                     style={{ width: '60px', height: '60px', zIndex: 2, position: 'relative', border: `4px solid ${exp.color}` }}>
                  <i className={`bi ${exp.icon} fs-4`} style={{ color: exp.color }}></i>
                </div>
              </Col>
              <Col md={5} className="fade-in-up">
                <div className={`p-3 ${index % 2 === 0 ? 'text-md-start' : 'text-md-end'}`}>
                  <span className="badge rounded-pill px-4 py-2 fs-6" style={{ backgroundColor: exp.color }}>{exp.period}</span>
                </div>
              </Col>
            </Row>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default Experience;
