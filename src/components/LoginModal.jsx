// src/components/LoginModal.jsx
import React, { useState } from 'react';
import { Modal, Form, Button, Alert, Tab, Tabs } from 'react-bootstrap';

const LoginModal = ({ show, onHide, onLogin }) => {
  const [activeTab, setActiveTab] = useState('login');
  const [loginData, setLoginData] = useState({ email: '', password: '' });
  const [registerData, setRegisterData] = useState({ 
    username: '', email: '', password: '', confirmPassword: '' 
  });
  const [alert, setAlert] = useState({ show: false, message: '', type: '' });

  const handleLoginChange = (e) => {
    setLoginData({
      ...loginData,
      [e.target.name]: e.target.value
    });
  };

  const handleRegisterChange = (e) => {
    setRegisterData({
      ...registerData,
      [e.target.name]: e.target.value
    });
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    
    if (!loginData.email || !loginData.password) {
      showAlert('Please fill in all fields', 'warning');
      return;
    }

    try {
      const response = await fetch('http://localhost:5000/api/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(loginData)
      });

      const data = await response.json();

      if (response.ok) {
        onLogin(data.user, data.token);
        showAlert('Login successful!', 'success');
      } else {
        showAlert(data.error || 'Login failed', 'danger');
      }
    } catch (error) {
      console.log("err", error);
      showAlert('Network error. Please try again.', 'danger');
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    
    if (!registerData.username || !registerData.email || !registerData.password) {
      showAlert('Please fill in all fields', 'warning');
      return;
    }

    if (registerData.password !== registerData.confirmPassword) {
      showAlert('Passwords do not match', 'warning');
      return;
    }

    try {
      const response = await fetch('http://localhost:5000/api/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          username: registerData.username,
          email: registerData.email,
          password: registerData.password
        })
      });

      const data = await response.json();

      if (response.ok) {
        showAlert('Registration successful! Please login.', 'success');
        setActiveTab('login');
        setRegisterData({ username: '', email: '', password: '', confirmPassword: '' });
      } else {
        showAlert(data.error || 'Registration failed', 'danger');
      }
    } catch (error) {
      console.log("err", error);
      showAlert('Network error. Please try again.', 'danger');
    }
  };

  const showAlert = (message, type) => {
    setAlert({ show: true, message, type });
    setTimeout(() => setAlert({ show: false, message: '', type: '' }), 5000);
  };

  const resetForms = () => {
    setLoginData({ email: '', password: '' });
    setRegisterData({ username: '', email: '', password: '', confirmPassword: '' });
    setAlert({ show: false, message: '', type: '' });
  };

  return (
    <Modal show={show} onHide={() => { onHide(); resetForms(); }} centered>
      <Modal.Header closeButton>
        <Modal.Title>
          <i className="fas fa-user me-2"></i>
          Welcome to StonArts<span className="text-warning">&</span>Works
        </Modal.Title>
      </Modal.Header>
      
      <Modal.Body>
        {alert.show && (
          <Alert variant={alert.type}>{alert.message}</Alert>
        )}

        <Tabs activeKey={activeTab} onSelect={(k) => setActiveTab(k)} className="mb-3">
          <Tab eventKey="login" title="Login">
            <Form onSubmit={handleLogin}>
              <Form.Group className="mb-3">
                <Form.Label>Email Address</Form.Label>
                <Form.Control
                  type="email"
                  name="email"
                  value={loginData.email}
                  onChange={handleLoginChange}
                  required
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Password</Form.Label>
                <Form.Control
                  type="password"
                  name="password"
                  value={loginData.password}
                  onChange={handleLoginChange}
                  required
                />
              </Form.Group>

              <Button variant="warning" type="submit" className="w-100">
                Sign In
              </Button>
            </Form>
          </Tab>

          <Tab eventKey="register" title="Register">
            <Form onSubmit={handleRegister}>
              <Form.Group className="mb-3">
                <Form.Label>Username</Form.Label>
                <Form.Control
                  type="text"
                  name="username"
                  value={registerData.username}
                  onChange={handleRegisterChange}
                  required
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Email Address</Form.Label>
                <Form.Control
                  type="email"
                  name="email"
                  value={registerData.email}
                  onChange={handleRegisterChange}
                  required
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Password</Form.Label>
                <Form.Control
                  type="password"
                  name="password"
                  value={registerData.password}
                  onChange={handleRegisterChange}
                  required
                />
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Confirm Password</Form.Label>
                <Form.Control
                  type="password"
                  name="confirmPassword"
                  value={registerData.confirmPassword}
                  onChange={handleRegisterChange}
                  required
                />
              </Form.Group>

              <Button variant="outline-warning" type="submit" className="w-100">
                Create Account
              </Button>
            </Form>
          </Tab>
        </Tabs>

        <div className="text-center">
          <small className="text-muted">
            Demo Admin Credentials:<br />
            Email: admin@stonarts.com | Password: password
          </small>
        </div>
      </Modal.Body>
    </Modal>
  );
};

export default LoginModal;