// src/components/About.jsx
import React from 'react';
import { Container, Row, Col, Card } from 'react-bootstrap';

const About = () => {
  return (
    <section id="about" className="py-5">
      <Container>
        <Row>
          <Col lg={12} className="text-center mb-5">
            <h2 className="section-title">About StonArts<span className="text-warning">&</span>Works</h2>
            <p className="section-subtitle">Master Craftsmen Since 1985</p>
          </Col>
        </Row>

        <Row className="align-items-center mb-5">
          <Col lg={6} className="mb-4">
            <div className="about-image-container">
              <img 
                src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                alt="Stone Craftsmanship"
                className="img-fluid rounded shadow"
              />
            </div>
          </Col>
          <Col lg={6}>
            <h3 className="text-dark mb-4">Our Legacy in Stone</h3>
            <p className="text-muted mb-4">
              For over three decades, StonArts<span className="text-warning">&</span>Works has been at the forefront 
              of stone artistry, blending traditional techniques with modern innovation. Our master craftsmen 
              transform raw stone into timeless masterpieces that tell stories for generations.
            </p>
            <p className="text-muted mb-4">
              From intricate temple carvings to contemporary architectural elements, each piece is crafted 
              with precision, passion, and an unwavering commitment to quality that has become our signature.
            </p>
            <div className="d-flex">
              <div className="me-4">
                <h4 className="text-warning">35+</h4>
                <p className="text-muted mb-0">Years Experience</p>
              </div>
              <div className="me-4">
                <h4 className="text-warning">1000+</h4>
                <p className="text-muted mb-0">Projects Completed</p>
              </div>
              <div>
                <h4 className="text-warning">50+</h4>
                <p className="text-muted mb-0">Master Craftsmen</p>
              </div>
            </div>
          </Col>
        </Row>

        <Row className="mt-5">
          <Col lg={12}>
            <h3 className="text-center mb-4">Why Choose Us?</h3>
          </Col>
        </Row>

        <Row>
          <Col lg={4} className="mb-4">
            <Card className="h-100 border-0 shadow-sm">
              <Card.Body className="text-center p-4">
                <div className="about-icon mb-3">
                  <i className="fas fa-award text-warning fa-3x"></i>
                </div>
                <Card.Title>Quality Craftsmanship</Card.Title>
                <Card.Text className="text-muted">
                  Each piece is meticulously crafted by skilled artisans with decades of experience 
                  in traditional and modern stone working techniques.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>

          <Col lg={4} className="mb-4">
            <Card className="h-100 border-0 shadow-sm">
              <Card.Body className="text-center p-4">
                <div className="about-icon mb-3">
                  <i className="fas fa-gem text-warning fa-3x"></i>
                </div>
                <Card.Title>Premium Materials</Card.Title>
                <Card.Text className="text-muted">
                  We source only the finest quality stones from trusted quarries, ensuring durability 
                  and beauty that stands the test of time.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>

          <Col lg={4} className="mb-4">
            <Card className="h-100 border-0 shadow-sm">
              <Card.Body className="text-center p-4">
                <div className="about-icon mb-3">
                  <i className="fas fa-handshake text-warning fa-3x"></i>
                </div>
                <Card.Title>Custom Solutions</Card.Title>
                <Card.Text className="text-muted">
                  From concept to completion, we work closely with clients to bring their vision to life, 
                  offering personalized designs and expert guidance.
                </Card.Text>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default About;