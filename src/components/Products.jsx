// client/src/components/Products.js
import React, { useState, useEffect } from "react";
import {
  Container,
  Row,
  Col,
  Card,
  Button,
  Modal,
  Spinner,
} from "react-bootstrap";
import Payment from "./Payment";
const Products = () => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState("all");

  const categories = ["all", "Sculpture", "Cladding", "Temple", "Custom"];

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/products");
      const data = await response.json();
      setProducts(data);
      setFilteredProducts(data);
    } catch (error) {
      console.error("Error fetching products:", error);
    } finally {
      setLoading(false);
    }
  };

  const filterProducts = (category) => {
    setActiveFilter(category);
    if (category === "all") {
      setFilteredProducts(products);
    } else {
      setFilteredProducts(
        products.filter((product) => product.category === category)
      );
    }
  };

  const openProductModal = (product) => {
    setSelectedProduct(product);
    setShowModal(true);
  };

  if (loading) {
    return (
      <section id="products" className="py-5 bg-light">
        <Container>
          <div className="text-center py-5">
            <Spinner animation="border" variant="warning" />
          </div>
        </Container>
      </section>
    );
  }

  return (
    <section id="products" className="py-5 bg-light">
      <Container>
        <Row>
          <Col lg={12} className="text-center mb-5">
            <h2 className="section-title">Our Stone Masterpieces</h2>
            <p className="section-subtitle">
              Crafted with precision and passion
            </p>
          </Col>
        </Row>

        {/* Filter Buttons */}
        <Row className="mb-4">
          <Col lg={12} className="text-center">
            {categories.map((category) => (
              <Button
                key={category}
                variant={activeFilter === category ? "warning" : "outline-dark"}
                className="me-2 mb-2 text-capitalize"
                onClick={() => filterProducts(category)}
              >
                {category}
              </Button>
            ))}
          </Col>
        </Row>

        {/* Products Grid */}
        <Row>
          {Array.isArray(filteredProducts) && filteredProducts.map((product, index) => (
            <Col lg={4} md={6} className="mb-4" key={product.id}>
              <Card
                className="product-card h-100 animate-card"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="product-image-container">
                  <Card.Img
                    variant="top"
                    src={product.image_url}
                    alt={product.name}
                    className="product-image"
                  />
                  <div className="product-overlay">
                    <Button
                      variant="warning"
                      onClick={() => openProductModal(product)}
                    >
                      <i className="fas fa-search-plus me-2"></i>View Details
                    </Button>
                  </div>
                </div>
                <Card.Body className="d-flex flex-column">
                  <Card.Title className="text-dark">{product.name}</Card.Title>
                  <Card.Text className="text-muted flex-grow-1">
                    {product.description.length > 100
                      ? `${product.description.substring(0, 100)}...`
                      : product.description}
                  </Card.Text>
                  <div className="d-flex justify-content-between align-items-center">
                    <span className="text-warning fw-bold">
                      ${product.price}
                    </span>
                    {product.featured && (
                      <span className="badge bg-danger">Featured</span>
                    )}
                  </div>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>

        {/* Product Modal */}
        <Modal
          show={showModal}
          onHide={() => setShowModal(false)}
          size="lg"
          centered
        >
          <Modal.Header closeButton>
            <Modal.Title>{selectedProduct?.name}</Modal.Title>
          </Modal.Header>
          <Modal.Body>
            {selectedProduct && (
              <Row>
                <Col md={6}>
                  <img
                    src={selectedProduct.image_url}
                    alt={selectedProduct.name}
                    className="img-fluid rounded"
                  />
                </Col>
                <Col md={6}>
                  <h5 className="text-warning">${selectedProduct.price}</h5>
                  <p className="text-muted">{selectedProduct.description}</p>
                  <div className="mb-3">
                    <strong>Category:</strong>{" "}
                    <span className="badge bg-dark">
                      {selectedProduct.category}
                    </span>
                  </div>
                  {selectedProduct.featured && (
                    <span className="badge bg-warning text-dark">
                      Featured Product
                    </span>
                  )}
                </Col>
              </Row>
            )}
          </Modal.Body>
          <Modal.Footer>
            <Button variant="outline-dark" onClick={() => setShowModal(false)}>
              Close
            </Button>
            <Button variant="warning" href="#contact">
              {/* <Payment/> */}
              <button type="submit">Buy React Course ₹2000</button>
              {/* <button type="submit">Buy React Course ₹2000</button> */}
            </Button>
          </Modal.Footer>
        </Modal>
      </Container>
    </section>
  );
};

export default Products;
