import { Container, Row, Col, Card } from 'react-bootstrap';

const About = () => {
  return (
    <section id="about" className="bg-light position-relative overflow-hidden">
      <Container>
        <h2 className="section-title">À propos de moi</h2>
        <Row className="mt-5 align-items-center">
          <Col md={6} className="mb-4 mb-md-0">
            <div className="pe-lg-5">
              <h3 className="fw-bold mb-4" style={{ color: '#967BB6' }}>Ma Philosophie</h3>
              <p className="lead" style={{ lineHeight: '1.9', color: '#555' }}>
                Je suis persuadée que le développement ne s'arrête pas à l'écriture de code. 
                C'est un art qui consiste à résoudre des problèmes complexes avec élégance. 
                Mon objectif est d'être un élément moteur au sein de votre structure, 
                en apportant ma rigueur et ma créativité à chaque projet.
              </p>
              <div className="d-flex align-items-center mt-4 p-3 bg-white rounded-4 shadow-sm">
                <div className="rounded-circle p-3 me-3" style={{ backgroundColor: '#E6E6FA' }}>
                  <i className="bi bi-quote fs-2" style={{ color: '#967BB6' }}></i>
                </div>
                <p className="mb-0 italic text-muted">
                  "Le seul moyen de faire du bon travail est d'aimer ce que vous faites."
                </p>
              </div>
            </div>
          </Col>
          <Col md={6}>
            <Row>
              <Col sm={6} className="mb-4">
                <Card className="custom-card h-100 p-3 text-center">
                  <div className="display-4 mb-3" style={{ color: '#FF69B4' }}>
                    <i className="bi bi-lightning-fill"></i>
                  </div>
                  <h5 className="fw-bold">Réactive</h5>
                  <p className="small text-muted mb-0">Développement agile et réponses rapides.</p>
                </Card>
              </Col>
              <Col sm={6} className="mb-4">
                <Card className="custom-card h-100 p-3 text-center">
                  <div className="display-4 mb-3" style={{ color: '#967BB6' }}>
                    <i className="bi bi-heart-fill"></i>
                  </div>
                  <h5 className="fw-bold">Passionnée</h5>
                  <p className="small text-muted mb-0">Chaque ligne de code est écrite avec soin.</p>
                </Card>
              </Col>
              <Col sm={12}>
                <Card className="custom-card p-4">
                  <h5 className="fw-bold mb-3"><i className="bi bi-stars me-2" style={{ color: '#FF69B4' }}></i>Mes Centres d'Intérêt</h5>
                  <div className="d-flex flex-wrap gap-2">
                    <span className="badge rounded-pill p-2 px-3" style={{ backgroundColor: '#E6E6FA', color: '#967BB6' }}>
                      <i className="bi bi-book me-2"></i>Lecture
                    </span>
                    <span className="badge rounded-pill p-2 px-3" style={{ backgroundColor: '#FFB6C1', color: '#FF69B4' }}>
                      <i className="bi bi-journal-text me-2"></i>Roman
                    </span>
                    <span className="badge rounded-pill p-2 px-3" style={{ backgroundColor: '#E6E6FA', color: '#967BB6' }}>
                      <i className="bi bi-music-note-beamed me-2"></i>Musique
                    </span>
                  </div>
                </Card>
              </Col>
            </Row>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default About;
