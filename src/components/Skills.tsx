import { Container, Row, Col, Badge, ProgressBar } from 'react-bootstrap';
import { Card } from 'react-bootstrap';

const Skills = () => {
  const mainSkills = [
    { name: 'React JS', level: 90, color: '#967BB6' },
    { name: 'Flutter', level: 85, color: '#FF69B4' },
    { name: 'Spring Boot', level: 80, color: '#967BB6' },
    { name: 'Laravel', level: 85, color: '#FF69B4' },
    { name: 'Angular JS', level: 75, color: '#967BB6' },
  ];

  const techSkills = [
    'HTML/CSS', 'WordPress', 'SQL', 'MySQL', 'Git/GitHub', 'Devops', 'Suite office'
  ];

  return (
    <section id="skills" className="py-5">
      <Container>
        <h2 className="section-title">Mes Super-Pouvoirs</h2>
        <Row className="mt-5 justify-content-center">
          <Col lg={6} className="mb-5 mb-lg-0">
            <Card className="custom-card p-4 h-100 shadow-lg border-0" style={{ background: 'linear-gradient(135deg, #ffffff 0%, #fdfbfb 100%)' }}>
              <h4 className="fw-bold mb-4" style={{ color: '#967BB6' }}>
                <i className="bi bi-code-slash me-2"></i>Technologies Clés
              </h4>
              {mainSkills.map((skill, index) => (
                <div key={index} className="mb-4">
                  <div className="d-flex justify-content-between mb-2">
                    <span className="fw-bold">{skill.name}</span>
                    <span className="text-muted">{skill.level}%</span>
                  </div>
                  <ProgressBar 
                    now={skill.level} 
                    style={{ height: '10px', borderRadius: '10px' }}
                    className="skill-bar"
                  />
                  <style>
                    {`
                      .skill-bar .progress-bar {
                        background: linear-gradient(to right, #E6E6FA, ${skill.color}) !important;
                      }
                    `}
                  </style>
                </div>
              ))}
            </Card>
          </Col>
          <Col lg={5}>
            <Card className="custom-card p-4 border-0 mb-4" style={{ background: '#E6E6FA' }}>
              <h4 className="fw-bold mb-4" style={{ color: '#FF69B4' }}>
                <i className="bi bi-tools me-2"></i>Autres Outils
              </h4>
              <div className="d-flex flex-wrap gap-3">
                {techSkills.map((skill, index) => (
                  <Badge 
                    key={index} 
                    className="p-3 px-4 fs-6 shadow-sm border-0" 
                    style={{ backgroundColor: '#967BB6', color: '#FFFFFF', borderRadius: '15px' }}
                  >
                    {skill}
                  </Badge>
                ))}
              </div>
            </Card>
            
            <Card className="custom-card p-4 border-0" style={{ background: '#E6E6FA' }}>
              <h4 className="fw-bold mb-3" style={{ color: '#967BB6' }}>
                <i className="bi bi-translate me-2"></i>Langues
              </h4>
              <div className="d-flex justify-content-between align-items-center mb-2">
                <span>Français</span>
                <Badge bg="white" style={{ color: '#967BB6' }} className="px-3 py-2 rounded-pill shadow-sm">Courant</Badge>
              </div>
              <div className="d-flex justify-content-between align-items-center">
                <span>Anglais</span>
                <Badge bg="white" style={{ color: '#967BB6' }} className="px-3 py-2 rounded-pill shadow-sm">Niveau scolaire</Badge>
              </div>
            </Card>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default Skills;
