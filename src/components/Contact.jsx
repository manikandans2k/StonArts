// src/components/Contact.jsx
import React, { useState } from 'react';
import { Container, Row, Col, Form, Button, Alert, Card } from 'react-bootstrap';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [alert, setAlert] = useState({ show: false, message: '', type: '' });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Basic validation
    if (!formData.name || !formData.email || !formData.message) {
      showAlert('Please fill in all required fields', 'warning');
      return;
    }

    try {
      const response = await fetch('http://localhost:5000/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      if (response.ok) {
        showAlert('Message sent successfully! We will get back to you soon.', 'success');
        setFormData({ name: '', email: '', phone: '', message: '' });
      } else {
        throw new Error('Failed to send message');
      }
    } catch (err) {
      console.log("err", err);
      showAlert('Error sending message. Please try again later.', 'danger');
    }
  };

  const showAlert = (message, type) => {
    setAlert({ show: true, message, type });
    setTimeout(() => setAlert({ show: false, message: '', type: '' }), 5000);
  };

  return (
    <section id="contact" className="py-5">
      <Container>
        <Row>
          <Col lg={12} className="text-center mb-5">
            <h2 className="section-title">Contact Us</h2>
            <p className="section-subtitle">Get in Touch for Your Stone Work Needs</p>
          </Col>
        </Row>

        <Row>
          <Col lg={8} className="mb-4">
            <Card className="border-0 shadow-sm">
              <Card.Body className="p-4">
                <h4 className="mb-4">Send us a Message</h4>
                
                {alert.show && (
                  <Alert variant={alert.type}>{alert.message}</Alert>
                )}

                <Form onSubmit={handleSubmit}>
                  <Row>
                    <Col md={6}>
                      <Form.Group className="mb-3">
                        <Form.Label>Full Name *</Form.Label>
                        <Form.Control
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                        />
                      </Form.Group>
                    </Col>
                    <Col md={6}>
                      <Form.Group className="mb-3">
                        <Form.Label>Email Address *</Form.Label>
                        <Form.Control
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                        />
                      </Form.Group>
                    </Col>
                  </Row>

                  <Form.Group className="mb-3">
                    <Form.Label>Phone Number</Form.Label>
                    <Form.Control
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                    />
                  </Form.Group>

                  <Form.Group className="mb-4">
                    <Form.Label>Message *</Form.Label>
                    <Form.Control
                      as="textarea"
                      rows={5}
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                    />
                  </Form.Group>

                  <Button variant="warning" type="submit" size="lg">
                    Send Message
                  </Button>
                </Form>
              </Card.Body>
            </Card>
          </Col>

          <Col lg={4}>
            <Card className="border-0 shadow-sm mb-4">
              <Card.Body className="p-4">
                <h5 className="mb-4">Contact Information</h5>
                
                <div className="contact-info mb-3">
                  <div className="d-flex align-items-center mb-3">
                    <i className="fas fa-map-marker-alt text-warning me-3 fa-lg"></i>
                    <div>
                      <h6 className="mb-0">Our Workshop</h6>
                      <p className="text-muted mb-0">123 Stonecraft Lane<br />Artisan District, City 560001</p>
                    </div>
                  </div>

                  <div className="d-flex align-items-center mb-3">
                    <i className="fas fa-phone text-warning me-3 fa-lg"></i>
                    <div>
                      <h6 className="mb-0">Call Us</h6>
                      <p className="text-muted mb-0">+91 98765 43210<br />+91 91234 56789</p>
                    </div>
                  </div>

                  <div className="d-flex align-items-center mb-3">
                    <i className="fas fa-envelope text-warning me-3 fa-lg"></i>
                    <div>
                      <h6 className="mb-0">Email Us</h6>
                      <p className="text-muted mb-0">info@stonarts.com<br />orders@stonarts.com</p>
                    </div>
                  </div>

                  <div className="d-flex align-items-center">
                    <i className="fas fa-clock text-warning me-3 fa-lg"></i>
                    <div>
                      <h6 className="mb-0">Working Hours</h6>
                      <p className="text-muted mb-0">Mon - Sat: 9:00 AM - 6:00 PM<br />Sunday: Closed</p>
                    </div>
                  </div>
                </div>
              </Card.Body>
            </Card>

            <Card className="border-0 shadow-sm">
              <Card.Body className="p-4">
                <h5 className="mb-3">Follow Us</h5>
                <div className="social-links">
                  <Button variant="outline-dark" className="me-2 mb-2">
                    <i className="fab fa-facebook-f"></i>
                  </Button>
                  <Button variant="outline-dark" className="me-2 mb-2">
                    <i className="fab fa-instagram"></i>
                  </Button>
                  <Button variant="outline-dark" className="me-2 mb-2">
                    <i className="fab fa-twitter"></i>
                  </Button>
                  <Button variant="outline-dark" className="me-2 mb-2">
                    <i className="fab fa-linkedin-in"></i>
                  </Button>
                  <Button variant="outline-dark" className="me-2 mb-2">
                    <i className="fab fa-youtube"></i>
                  </Button>
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default Contact;