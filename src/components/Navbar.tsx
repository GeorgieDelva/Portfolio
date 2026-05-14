import { Navbar as BsNavbar, Nav, Container } from 'react-bootstrap';

const Navigation = () => {
  return (
    <BsNavbar expand="lg" fixed="top" className="navbar px-3">
      <Container>
        <BsNavbar.Brand href="#home" className="fw-bold fs-3" style={{ color: '#967BB6' }}>
          G<span style={{ color: '#FF69B4' }}>.</span>Delva
        </BsNavbar.Brand>
        <BsNavbar.Toggle aria-controls="basic-navbar-nav" className="border-0 shadow-none">
          <span className="navbar-toggler-icon"></span>
        </BsNavbar.Toggle>
        <BsNavbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto align-items-center">
            <Nav.Link href="#home">Accueil</Nav.Link>
            <Nav.Link href="#about">À propos</Nav.Link>
            <Nav.Link href="#skills">Compétences</Nav.Link>
            <Nav.Link href="#projects">Projets</Nav.Link>
            <Nav.Link href="#contact" className="btn btn-custom text-white ms-lg-3 px-4 py-2">Contact</Nav.Link>
          </Nav>
        </BsNavbar.Collapse>
      </Container>
    </BsNavbar>
  );
};

export default Navigation;
