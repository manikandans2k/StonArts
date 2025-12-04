// src/components/Services.jsx
import React, { useState, useEffect } from 'react';
import { Container, Row, Col, Card, Spinner } from 'react-bootstrap';

const Services = () => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchServices();
  }, []);

  const fetchServices = async () => {
    try {
      // Simulate API call - replace with actual endpoint
      setTimeout(() => {
        const mockServices = [
          {
            id: 1,
            title: 'Stone Engraving',
            description: 'Professional stone engraving services with precision and artistry for memorials, signs, and decorative elements.',
            icon: 'fas fa-monument'
          },
          {
            id: 2,
            title: 'Stone Cladding',
            description: 'Beautiful stone cladding solutions for interior and exterior walls, creating stunning architectural features.',
            icon: 'fas fa-layer-group'
          },
          {
            id: 3,
            title: 'Temple Works',
            description: 'Traditional temple stone works with intricate religious motifs and architectural elements.',
            icon: 'fas fa-place-of-worship'
          },
          {
            id: 4,
            title: 'Custom Artistry',
            description: 'Custom stone artistry tailored to your specific needs, from sculptures to functional pieces.',
            icon: 'fas fa-palette'
          },
          {
            id: 5,
            title: 'Restoration',
            description: 'Expert stone restoration and preservation services for historical and antique pieces.',
            icon: 'fas fa-hammer'
          },
          {
            id: 6,
            title: 'Consultation',
            description: 'Professional consultation services for stone selection, design, and project planning.',
            icon: 'fas fa-comments'
          }
        ];
        setServices(mockServices);
        setLoading(false);
      }, 1000);
    } catch (error) {
      console.error('Error fetching services:', error);
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <section id="services" className="py-5 bg-light">
        <Container>
          <div className="text-center py-5">
            <Spinner animation="border" variant="warning" />
          </div>
        </Container>
      </section>
    );
  }

  return (
    <section id="services" className="py-5 bg-light">
      <Container>
        <Row>
          <Col lg={12} className="text-center mb-5">
            <h2 className="section-title">Our Services</h2>
            <p className="section-subtitle">Comprehensive Stone Work Solutions</p>
          </Col>
        </Row>

        <Row>
          {services.map((service, index) => (
            <Col lg={4} md={6} className="mb-4" key={service.id}>
              <Card 
                className="service-card h-100 border-0 shadow-sm animate-card"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <Card.Body className="text-center p-4">
                  <div className="service-icon mb-3">
                    <i className={`${service.icon} text-warning fa-3x`}></i>
                  </div>
                  <Card.Title className="h5">{service.title}</Card.Title>
                  <Card.Text className="text-muted">
                    {service.description}
                  </Card.Text>
                  <div className="service-hover">
                    <button className="btn btn-outline-warning btn-sm">
                      Learn More
                    </button>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>

        <Row className="mt-5">
          <Col lg={12} className="text-center">
            <div className="bg-dark text-white p-5 rounded">
              <h3 className="text-warning mb-3">Ready to Start Your Project?</h3>
              <p className="mb-4">Contact us for a free consultation and quote</p>
              <a href="#contact" className="btn btn-warning btn-lg">
                Get Free Quote
              </a>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default Services;