import { Container, Row, Col } from 'react-bootstrap';
import profileImg from '../../img/WhatsApp Image 2026-05-09 at 18.49.56 (1).jpg';

const Hero = () => {
  return (
    <section id="home" className="position-relative overflow-hidden pt-5">
      <div className="bg-blob blob-1"></div>
      <div className="bg-blob blob-2"></div>
      
      <Container className="pt-5">
        <Row className="align-items-center">
          <Col lg={7} className="fade-in-up">
            <span className="badge bg-rose-light text-hotpink mb-3 px-3 py-2 rounded-pill" 
                  style={{ backgroundColor: '#FFB6C1', color: '#FF69B4', fontWeight: 600 }}>
              Hello World! Je suis
            </span>
            <h1 className="display-1 fw-bold mb-2 mt-2" style={{ color: '#967BB6' }}>
              Nouelamo <span style={{ color: '#FF69B4' }}>Georgie</span> Delva
            </h1>
            <h2 className="display-6 fw-light mb-4 text-muted">
              Développeuse Web & Mobile
            </h2>
            <p className="lead mb-5 text-secondary" style={{ maxWidth: '600px', lineHeight: '1.8' }}>
              Passionnée, déterminée, sérieuse et autonome. Je transforme vos idées en expériences numériques 
              uniques et performantes. Bienvenue dans mon univers créatif !
            </p>
            <div className="d-flex gap-3">
              <a href="#contact" className="btn btn-custom btn-lg">Travaillons ensemble</a>
              <a href="#projects" className="btn btn-outline-custom btn-lg">Voir mes projets</a>
            </div>
          </Col>
          <Col lg={5} className="text-center mt-5 mt-lg-0 fade-in-up" style={{ animationDelay: '0.2s' }}>
            <div className="position-relative d-inline-block">
              <div className="position-absolute translate-middle top-50 start-50 rounded-circle" 
                   style={{ width: '110%', height: '110%', border: '2px dashed #FF69B4', animation: 'rotate 20s linear infinite' }}></div>
              <img 
                src={profileImg} 
                alt="Nouelamo Georgie Delva" 
                className="img-fluid rounded-circle shadow-lg position-relative" 
                style={{ 
                  width: '380px', 
                  height: '380px', 
                  objectFit: 'cover',
                  border: '10px solid white'
                }}
              />
            </div>
          </Col>
        </Row>
      </Container>
      
      <style>
        {`
          @keyframes rotate {
            from { transform: translate(-50%, -50%) rotate(0deg); }
            to { transform: translate(-50%, -50%) rotate(360deg); }
          }
        `}
      </style>
    </section>
  );
};

export default Hero;
