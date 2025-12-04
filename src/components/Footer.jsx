// src/components/Footer.jsx
import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-dark text-light py-5">
      <Container>
        <Row>
          <Col lg={4} className="mb-4">
            <h5 className="text-warning mb-3">
              <i className="fas fa-gem me-2"></i>
              StonArts<span className="text-warning">&</span>Works
            </h5>
            <p className="text-light">
              Transforming stone into timeless art since 1985. Master craftsmen 
              creating exquisite stone works for generations with precision and passion.
            </p>
            <div className="social-links">
              <a href="#" className="text-light me-3">
                <i className="fab fa-facebook-f"></i>
              </a>
              <a href="#" className="text-light me-3">
                <i className="fab fa-instagram"></i>
              </a>
              <a href="#" className="text-light me-3">
                <i className="fab fa-twitter"></i>
              </a>
              <a href="#" className="text-light">
                <i className="fab fa-linkedin-in"></i>
              </a>
            </div>
          </Col>

          <Col lg={2} className="mb-4">
            <h6 className="text-warning mb-3">Quick Links</h6>
            <ul className="list-unstyled">
              <li><a href="#home" className="text-light text-decoration-none">Home</a></li>
              <li><a href="#about" className="text-light text-decoration-none">About</a></li>
              <li><a href="#products" className="text-light text-decoration-none">Products</a></li>
              <li><a href="#services" className="text-light text-decoration-none">Services</a></li>
              <li><a href="#contact" className="text-light text-decoration-none">Contact</a></li>
            </ul>
          </Col>

          <Col lg={3} className="mb-4">
            <h6 className="text-warning mb-3">Our Services</h6>
            <ul className="list-unstyled">
              <li><a href="#" className="text-light text-decoration-none">Stone Engraving</a></li>
              <li><a href="#" className="text-light text-decoration-none">Stone Cladding</a></li>
              <li><a href="#" className="text-light text-decoration-none">Temple Works</a></li>
              <li><a href="#" className="text-light text-decoration-none">Custom Artistry</a></li>
              <li><a href="#" className="text-light text-decoration-none">Restoration</a></li>
            </ul>
          </Col>

          <Col lg={3}>
            <h6 className="text-warning mb-3">Contact Info</h6>
            <div className="text-light">
              <p className="mb-2">
                <i className="fas fa-map-marker-alt me-2 text-warning"></i>
                123 Stonecraft Lane, Artisan District
              </p>
              <p className="mb-2">
                <i className="fas fa-phone me-2 text-warning"></i>
                +91 98765 43210
              </p>
              <p className="mb-2">
                <i className="fas fa-envelope me-2 text-warning"></i>
                info@stonarts.com
              </p>
              <p className="mb-0">
                <i className="fas fa-clock me-2 text-warning"></i>
                Mon-Sat: 9AM-6PM
              </p>
            </div>
          </Col>
        </Row>

        <hr className="my-4 bg-light" />

        <Row>
          <Col lg={12} className="text-center">
            <p className="mb-0">
              &copy; {currentYear} StonArts<span className="text-warning">&</span>Works. All rights reserved. | 
              Designed with <i className="fas fa-heart text-danger"></i> for Stone Art Lovers
            </p>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;