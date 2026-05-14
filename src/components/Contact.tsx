import { Container, Row, Col, Card } from 'react-bootstrap';
import { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';

const Contact = () => {
  const form = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');

  const sendEmail = (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.current) return;

    setStatus('sending');

    // IMPORTANT : Vérifiez bien que vous avez remplacé les IDs ci-dessous
    // par les vrais IDs de votre tableau de bord EmailJS
    emailjs.sendForm(
      'service_bbj4pao', // Exemple: service_xxxxxx
      'template_tizquei', // Exemple: template_xxxxxx
      form.current, 
      {
        publicKey: 'uuMnBUwQ7HOzuR2_I', // Exemple: xxxxxxxxxxxxxxxx
      }
    )
      .then((result) => {
          console.log('SUCCESS!', result.text);
          setStatus('success');
          form.current?.reset();
          setTimeout(() => setStatus('idle'), 5000);
      }, (error) => {
          console.error('FAILED...', error.text);
          setStatus('error');
          setTimeout(() => setStatus('idle'), 5000);
          
          // Petit conseil pour l'utilisateur dans la console
          if (error.text.includes('reCaptcha')) {
            console.warn("EmailJS : Vérifiez si vous avez activé reCaptcha dans votre modèle.");
          }
          if (error.status === 400) {
            console.warn("EmailJS : Vérifiez que vos IDs (Service, Template, Public Key) sont corrects.");
          }
      });
  };

  return (
    <section id="contact" className="py-5 bg-white overflow-hidden position-relative">
      <div className="bg-blob blob-2" style={{ top: 'auto', bottom: '-100px', left: '-100px' }}></div>
      <Container>
        <h2 className="section-title">On Discute ?</h2>
        <p className="text-center text-muted mb-5">N'hésitez pas à me contacter pour toute opportunité ou collaboration.</p>
        <Row className="justify-content-center">
          <Col lg={10}>
            <Card className="custom-card p-5 border-0 shadow-lg" style={{ background: 'linear-gradient(135deg, #E6E6FA 0%, #FFB6C1 100%)' }}>
              <Row className="align-items-center">
                <Col md={6} className="text-white mb-4 mb-md-0">
                  <h3 className="fw-bold mb-4">Contactez-moi directement</h3>
                  <div className="d-flex align-items-center mb-4">
                    <div className="bg-white rounded-circle p-2 me-3" style={{ width: '50px', height: '50px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <i className="bi bi-geo-alt-fill fs-4" style={{ color: '#FF69B4' }}></i>
                    </div>
                    <div>
                      <h6 className="mb-0 fw-bold">Localisation</h6>
                      <p className="mb-0">Douala, Cameroun</p>
                    </div>
                  </div>
                  <div className="d-flex align-items-center mb-4">
                    <div className="bg-white rounded-circle p-2 me-3" style={{ width: '50px', height: '50px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <i className="bi bi-envelope-heart-fill fs-4" style={{ color: '#FF69B4' }}></i>
                    </div>
                    <div>
                      <h6 className="mb-0 fw-bold">Email</h6>
                      <p className="mb-0">nouelamogeorgie@gmail.com</p>
                    </div>
                  </div>
                  <div className="d-flex align-items-center">
                    <div className="bg-white rounded-circle p-2 me-3" style={{ width: '50px', height: '50px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <i className="bi bi-phone-vibrate-fill fs-4" style={{ color: '#FF69B4' }}></i>
                    </div>
                    <div>
                      <h6 className="mb-0 fw-bold">Téléphone</h6>
                      <p className="mb-0">690393466 / 680766907</p>
                    </div>
                  </div>
                </Col>
                <Col md={6}>
                  <div className="bg-white p-4 rounded-4 shadow-sm">
                    <h5 className="fw-bold mb-4" style={{ color: '#967BB6' }}>Envoyez un message</h5>
                    <form ref={form} onSubmit={sendEmail}>
                      <div className="mb-3">
                        <label className="small mb-1 text-muted">Nom complet</label>
                        <input 
                          type="text" 
                          name="user_name"
                          className="form-control border-0 bg-light p-3" 
                          placeholder="Ex: Georgie Delva" 
                          style={{ borderRadius: '12px' }} 
                          required 
                        />
                      </div>
                      <div className="mb-3">
                        <label className="small mb-1 text-muted">Adresse Email</label>
                        <input 
                          type="email" 
                          name="user_email"
                          className="form-control border-0 bg-light p-3" 
                          placeholder="Ex: nom@gmail.com" 
                          style={{ borderRadius: '12px' }} 
                          required 
                        />
                      </div>
                      <div className="mb-3">
                        <label className="small mb-1 text-muted">Message</label>
                        <textarea 
                          name="message"
                          className="form-control border-0 bg-light p-3" 
                          rows={4} 
                          placeholder="Votre message ici..." 
                          style={{ borderRadius: '12px' }} 
                          required
                        ></textarea>
                      </div>
                      <button 
                        type="submit" 
                        className="btn btn-custom w-100 py-3"
                        disabled={status === 'sending'}
                      >
                        {status === 'sending' ? 'Envoi en cours...' : 'Envoyer le message'}
                      </button>

                      {status === 'success' && (
                        <div className="alert alert-success mt-3 border-0 small py-2 text-center" style={{ backgroundColor: '#E6E6FA', color: '#967BB6' }}>
                          Message envoyé avec succès ! ❤️ Je vous répondrai bientôt.
                        </div>
                      )}
                      {status === 'error' && (
                        <div className="alert alert-danger mt-3 border-0 small py-2 text-center" style={{ backgroundColor: '#FFB6C1', color: '#FF69B4' }}>
                          Oups ! L'envoi a échoué. Veuillez réessayer plus tard.
                        </div>
                      )}
                    </form>
                  </div>
                </Col>
              </Row>
            </Card>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default Contact;
