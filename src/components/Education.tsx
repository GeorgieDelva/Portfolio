import { Container, Row, Col, Card } from 'react-bootstrap';

const Education = () => {
  const educationData = [
    { year: '2022', degree: 'Licence en Informatique', institution: 'Université de Dschang', icon: 'bi-mortarboard' },
    { year: '2019', degree: 'Baccalauréat F5', institution: 'Lycée Polyvalent de Bonabéri', icon: 'bi-journal-check' },
    { year: '2012', degree: 'CEP', institution: 'École primaire émergence', icon: 'bi-book' }
  ];

  return (
    <section id="education" className="py-5">
      <Container>
        <h2 className="section-title">Ma Formation</h2>
        <Row className="mt-5 justify-content-center">
          {educationData.map((edu, index) => (
            <Col md={4} key={index} className="mb-4 fade-in-up" style={{ animationDelay: `${index * 0.2}s` }}>
              <Card className="custom-card text-center p-4 h-100 border-0 shadow-sm" 
                    style={{ background: 'linear-gradient(135deg, #ffffff 0%, #fdfbfb 100%)' }}>
                <div className="bg-lavender rounded-circle p-3 mx-auto mb-4" 
                     style={{ backgroundColor: '#E6E6FA', width: '70px', height: '70px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <i className={`bi ${edu.icon} fs-2`} style={{ color: '#967BB6' }}></i>
                </div>
                <h5 className="fw-bold mb-2">{edu.degree}</h5>
                <p className="text-muted mb-3">{edu.institution}</p>
                <Badge bg="rose-light" className="px-3 py-2 rounded-pill" 
                       style={{ backgroundColor: '#FFB6C1', color: '#FF69B4' }}>
                  {edu.year}
                </Badge>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
};

import { Badge } from 'react-bootstrap';
export default Education;
