// client/src/components/AdminPanel.js
import React, { useState, useEffect } from "react";
import {
  Modal,
  Container,
  Row,
  Col,
  Card,
  Button,
  Form,
  Table,
  Alert,
  Spinner,
} from "react-bootstrap";

const AdminPanel = ({ show, onHide }) => {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [products, setProducts] = useState([]);
  const [contacts, setContacts] = useState([]);
  const [showProductForm, setShowProductForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [alert, setAlert] = useState({ show: false, message: "", type: "" });
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    image_url: "",
    category: "",
    price: "",
    featured: false,
  });

  useEffect(() => {
    if (show) {
      fetchData();
    }
  }, [show]);

  const fetchData = async () => {
    try {
      setLoading(true);
      const token = localStorage.getItem("token");

      if (activeTab === "dashboard") {
        // Fetch both products and contacts for dashboard
        const [productsResponse, contactsResponse] = await Promise.all([
          fetch("http://localhost:5000/api/admin/products", {
            headers: { Authorization: `Bearer ${token}` },
          }),
          fetch("http://localhost:5000/api/admin/contacts", {
            headers: { Authorization: `Bearer ${token}` },
          }),
        ]);

        if (!productsResponse.ok || !contactsResponse.ok) {
          throw new Error("Failed to fetch dashboard data");
        }

        const productsData = await productsResponse.json();
        const contactsData = await contactsResponse.json();

        setProducts(productsData);
        setContacts(contactsData);
      } else if (activeTab === "products") {
        const response = await fetch(
          "http://localhost:5000/api/admin/products",
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );

        if (!response.ok) {
          throw new Error("Failed to fetch products");
        }

        const data = await response.json();
        setProducts(data);
      } else if (activeTab === "contacts") {
        console.log("Fetching contacts..."); // Debug log

        const response = await fetch(
          "http://localhost:5000/api/admin/contacts",
          {
            headers: { Authorization: `Bearer ${token}` },
          }
        );

        console.log("Contacts response status:", response.status); // Debug status
        console.log("Contacts response ok:", response.ok); // Debug ok status

        if (!response.ok) {
          const errorText = await response.text();
          console.error("Contacts error details:", {
            status: response.status,
            statusText: response.statusText,
            errorText: errorText,
          });
          throw new Error(
            `Failed to fetch contacts: ${response.status} ${response.statusText}`
          );
        }

        const data = await response.json();
        console.log("Contacts data received:", data);
        setContacts(data);
      }
    } catch (error) {
      console.error("Full fetch error:", error); // Detailed error log
      showAlert("Error fetching data: " + error.message, "danger");
    } finally {
      setLoading(false);
    }
  };

  const showAlert = (message, type) => {
    setAlert({ show: true, message, type });
    setTimeout(() => setAlert({ show: false, message: "", type: "" }), 5000);
  };

  const handleFormChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const resetForm = () => {
    setFormData({
      name: "",
      description: "",
      image_url: "",
      category: "",
      price: "",
      featured: false,
    });
    setEditingProduct(null);
  };

  const handleSubmitProduct = async (e) => {
    e.preventDefault();

    // Basic validation
    if (
      !formData.name ||
      !formData.description ||
      !formData.image_url ||
      !formData.category ||
      !formData.price
    ) {
      showAlert("Please fill in all required fields", "warning");
      return;
    }

    try {
      const token = localStorage.getItem("token");
      const url = editingProduct
        ? `http://localhost:5000/api/admin/products/${editingProduct.id}`
        : "http://localhost:5000/api/admin/products";

      const method = editingProduct ? "PUT" : "POST";

      const response = await fetch(url, {
        method: method,
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...formData,
          price: parseFloat(formData.price),
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to save product");
      }

      showAlert(
        `Product ${editingProduct ? "updated" : "added"} successfully!`,
        "success"
      );
      setShowProductForm(false);
      resetForm();
      fetchData();
    } catch (error) {
      showAlert("Error saving product: " + error.message, "danger");
    }
  };

  const handleEditProduct = (product) => {
    setEditingProduct(product);
    setFormData({
      name: product.name,
      description: product.description,
      image_url: product.image_url,
      category: product.category,
      price: product.price.toString(),
      featured: product.featured,
    });
    setShowProductForm(true);
  };

  const handleDeleteProduct = async (id) => {
    if (!window.confirm("Are you sure you want to delete this product?")) {
      return;
    }

    try {
      const token = localStorage.getItem("token");
      const response = await fetch(
        `http://localhost:5000/api/admin/products/${id}`,
        {
          method: "DELETE",
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      if (!response.ok) {
        throw new Error("Failed to delete product");
      }

      showAlert("Product deleted successfully", "success");
      fetchData();
    } catch (error) {
      showAlert("Error deleting product: " + error.message, "danger");
    }
  };

  const ProductFormModal = () => (
    <Modal
      show={showProductForm}
      onHide={() => {
        setShowProductForm(false);
        resetForm();
      }}
      size="lg"
    >
      <Modal.Header closeButton>
        <Modal.Title>
          {editingProduct ? "Edit Product" : "Add New Product"}
        </Modal.Title>
      </Modal.Header>
      <Form onSubmit={handleSubmitProduct}>
        <Modal.Body>
          <Row>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Product Name *</Form.Label>
                <Form.Control
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleFormChange}
                  required
                />
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Category *</Form.Label>
                <Form.Select
                  name="category"
                  value={formData.category}
                  onChange={handleFormChange}
                  required
                >
                  <option value="">Select Category</option>
                  <option value="Sculpture">Sculpture</option>
                  <option value="Cladding">Cladding</option>
                  <option value="Temple">Temple Works</option>
                  <option value="Custom">Custom Artistry</option>
                </Form.Select>
              </Form.Group>
            </Col>
          </Row>

          <Form.Group className="mb-3">
            <Form.Label>Description *</Form.Label>
            <Form.Control
              as="textarea"
              rows={3}
              name="description"
              value={formData.description}
              onChange={handleFormChange}
              required
            />
          </Form.Group>

          <Form.Group className="mb-3">
            <Form.Label>Image URL *</Form.Label>
            <Form.Control
              type="url"
              name="image_url"
              value={formData.image_url}
              onChange={handleFormChange}
              placeholder="https://example.com/image.jpg"
              required
            />
          </Form.Group>

          <Row>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Label>Price ($) *</Form.Label>
                <Form.Control
                  type="number"
                  step="0.01"
                  name="price"
                  value={formData.price}
                  onChange={handleFormChange}
                  required
                />
              </Form.Group>
            </Col>
            <Col md={6}>
              <Form.Group className="mb-3">
                <Form.Check
                  type="checkbox"
                  name="featured"
                  label="Featured Product"
                  checked={formData.featured}
                  onChange={handleFormChange}
                />
              </Form.Group>
            </Col>
          </Row>
        </Modal.Body>
        <Modal.Footer>
          <Button
            variant="secondary"
            onClick={() => {
              setShowProductForm(false);
              resetForm();
            }}
          >
            Cancel
          </Button>
          <Button variant="warning" type="submit">
            {editingProduct ? "Update Product" : "Add Product"}
          </Button>
        </Modal.Footer>
      </Form>
    </Modal>
  );

  const renderDashboard = () => (
    <div>
      <h4>Dashboard Overview</h4>
      <Row className="mb-4">
        <Col md={4}>
          <Card className="text-center">
            <Card.Body>
              <Card.Title>
                <i className="fas fa-box text-primary fa-2x"></i>
              </Card.Title>
              <Card.Text>
                <h3>{products.length}</h3>
                Total Products
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4}>
          <Card className="text-center">
            <Card.Body>
              <Card.Title>
                <i className="fas fa-envelope text-success fa-2x"></i>
              </Card.Title>
              <Card.Text>
                <h3>{contacts.length}</h3>
                Total Contacts
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4}>
          <Card className="text-center">
            <Card.Body>
              <Card.Title>
                <i className="fas fa-star text-warning fa-2x"></i>
              </Card.Title>
              <Card.Text>
                <h3>{products.filter((p) => p.featured).length}</h3>
                Featured Products
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>
      </Row>

      <Card>
        <Card.Header>
          <h5 className="mb-0">Recent Activity</h5>
        </Card.Header>
        <Card.Body>
          <p>
            Welcome to the StonArts&Works Admin Panel. Use the tabs to manage
            products and view customer inquiries.
          </p>
          <ul>
            <li>Products Tab: Manage your stone artwork catalog</li>
            <li>Contacts Tab: View customer inquiries and messages</li>
          </ul>
        </Card.Body>
      </Card>
    </div>
  );

  const renderProducts = () => (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h4>Product Management</h4>
        <Button variant="warning" onClick={() => setShowProductForm(true)}>
          <i className="fas fa-plus me-2"></i>Add Product
        </Button>
      </div>

      {loading ? (
        <div className="text-center py-5">
          <Spinner animation="border" variant="warning" />
          <p className="mt-2">Loading products...</p>
        </div>
      ) : (
        <Table responsive striped hover>
          <thead className="table-dark">
            <tr>
              <th>Image</th>
              <th>Name</th>
              <th>Category</th>
              <th>Price</th>
              <th>Featured</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.length === 0 ? (
              <tr>
                <td colSpan="6" className="text-center py-4">
                  <i className="fas fa-box-open fa-3x text-muted mb-3"></i>
                  <p>No products found. Add your first product!</p>
                </td>
              </tr>
            ) : (
              products.map((product) => (
                <tr key={product.id}>
                  <td>
                    <img
                      src={product.image_url}
                      alt={product.name}
                      style={{
                        width: "60px",
                        height: "60px",
                        objectFit: "cover",
                      }}
                      className="rounded border"
                      onError={(e) => {
                        e.target.src =
                          "https://via.placeholder.com/60x60?text=No+Image";
                      }}
                    />
                  </td>
                  <td className="fw-semibold">{product.name}</td>
                  <td>
                    <span className="badge bg-dark">{product.category}</span>
                  </td>
                  <td>${parseFloat(product.price).toFixed(2)}</td>
                  <td>
                    {product.featured ? (
                      <i
                        className="fas fa-check-circle text-success fa-lg"
                        title="Featured"
                      ></i>
                    ) : (
                      <i
                        className="fas fa-times-circle text-secondary fa-lg"
                        title="Not Featured"
                      ></i>
                    )}
                  </td>
                  <td>
                    <Button
                      variant="outline-primary"
                      size="sm"
                      className="me-2"
                      onClick={() => handleEditProduct(product)}
                      title="Edit Product"
                    >
                      <i className="fas fa-edit"></i>
                    </Button>
                    <Button
                      variant="outline-danger"
                      size="sm"
                      onClick={() => handleDeleteProduct(product.id)}
                      title="Delete Product"
                    >
                      <i className="fas fa-trash"></i>
                    </Button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </Table>
      )}
    </div>
  );

  const renderContacts = () => (
    <div>
      <h4>Customer Inquiries</h4>
      {loading ? (
        <div className="text-center py-5">
          <Spinner animation="border" variant="warning" />
          <p className="mt-2">Loading contacts...</p>
        </div>
      ) : (
        <Table responsive striped hover>
          <thead className="table-dark">
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Message</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {contacts.length === 0 ? (
              <tr>
                <td colSpan="5" className="text-center py-4">
                  <i className="fas fa-inbox fa-3x text-muted mb-3"></i>
                  <p>No customer inquiries yet.</p>
                </td>
              </tr>
            ) : (
              contacts.map((contact) => (
                <tr key={contact.id}>
                  <td className="fw-semibold">{contact.name}</td>
                  <td>{contact.email}</td>
                  <td>{contact.phone || "N/A"}</td>
                  <td>
                    <span title={contact.message}>
                      {contact.message.length > 50
                        ? `${contact.message.substring(0, 50)}...`
                        : contact.message}
                    </span>
                  </td>
                  <td>{new Date(contact.created_at).toLocaleDateString()}</td>
                </tr>
              ))
            )}
          </tbody>
        </Table>
      )}
    </div>
  );

  return (
    <Modal show={show} onHide={onHide} size="xl" centered scrollable>
      <Modal.Header closeButton className="bg-primary text-white">
        <Modal.Title>
          <i className="fas fa-cog me-2"></i>
          Admin Panel - StonArts&Works
        </Modal.Title>
      </Modal.Header>

      <Modal.Body className="p-0">
        <Container fluid>
          <Row>
            <Col lg={3} className="bg-light p-0 border-end">
              <div className="d-flex flex-column p-3">
                <Button
                  variant={
                    activeTab === "dashboard" ? "warning" : "outline-dark"
                  }
                  className="mb-2 text-start"
                  onClick={() => setActiveTab("dashboard")}
                >
                  <i className="fas fa-tachometer-alt me-2"></i>Dashboard
                </Button>
                <Button
                  variant={
                    activeTab === "products" ? "warning" : "outline-dark"
                  }
                  className="mb-2 text-start"
                  onClick={() => setActiveTab("products")}
                >
                  <i className="fas fa-box me-2"></i>Products
                </Button>
                <Button
                  variant={
                    activeTab === "contacts" ? "warning" : "outline-dark"
                  }
                  className="mb-2 text-start"
                  onClick={() => setActiveTab("contacts")}
                >
                  <i className="fas fa-envelope me-2"></i>Contacts
                </Button>
              </div>
            </Col>

            <Col lg={9} className="p-4">
              {alert.show && (
                <Alert
                  variant={alert.type}
                  dismissible
                  onClose={() =>
                    setAlert({ show: false, message: "", type: "" })
                  }
                >
                  {alert.message}
                </Alert>
              )}

              {activeTab === "dashboard" && renderDashboard()}
              {activeTab === "products" && renderProducts()}
              {activeTab === "contacts" && renderContacts()}
            </Col>
          </Row>
        </Container>
      </Modal.Body>

      <ProductFormModal />
    </Modal>
  );
};

export default AdminPanel;
