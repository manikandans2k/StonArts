// client/src/components/Hero.js
import React from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';

const Hero = () => {
  return (
    <section id="home" className="hero-section">
      <div className="hero-overlay"></div>
      <Container>
        <Row className="min-vh-100 align-items-center">
          <Col lg={8} className="mx-auto text-center text-white">
            <h1 className="hero-title animate-fade-in">
              StonArts<span className="text-warning">&</span>Works
            </h1>
            <p className="hero-subtitle animate-fade-in-delay">
              Transforming Stone into Timeless Art
            </p>
            <p className="hero-description animate-fade-in-delay-2">
              Master craftsmen creating exquisite stone works for generations. 
              From traditional sculptures to modern architectural marvels.
            </p>
            <div className="hero-buttons animate-fade-in-delay-3">
              <Button variant="warning" size="lg" className="me-3" href="#products">
                View Our Work
              </Button>
              <Button variant="outline-light" size="lg" href="#contact">
                Get Quote
              </Button>
            </div>
          </Col>
        </Row>
      </Container>
      
      <div className="scroll-indicator">
        <div className="mouse">
          <div className="wheel"></div>
        </div>
        <div className="arrow"></div>
      </div>
    </section>
  );
};

export default Hero;