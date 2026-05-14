import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Education from './components/Education';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Contact from './components/Contact';
import 'bootstrap-icons/font/bootstrap-icons.css';
import './App.css';

function App() {
  return (
    <div className="App">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Education />
        <Experience />
        <Projects />
        <Contact />
      </main>
      <footer className="py-5 bg-white border-top">
        <div className="container text-center">
          <h4 className="fw-bold mb-4" style={{ color: '#967BB6' }}>G.Delva</h4>
          <div className="d-flex justify-content-center gap-4 mb-4">
            <a href="#" className="text-muted fs-4"><i className="bi bi-github"></i></a>
            <a href="#" className="text-muted fs-4"><i className="bi bi-linkedin"></i></a>
            <a href="#" className="text-muted fs-4"><i className="bi bi-twitter-x"></i></a>
          </div>
          <p className="text-muted mb-0">&copy; {new Date().getFullYear()} NOUELAMO GEORGIE DELVA. Fait avec ❤️ et passion.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
