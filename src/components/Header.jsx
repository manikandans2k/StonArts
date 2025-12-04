// client/src/components/Header.js
import React from 'react';
import { Navbar, Nav, Button } from 'react-bootstrap';

const Header = ({ user, onLoginClick, onLogout, onAdminClick }) => {
  return (
    <Navbar bg="dark" variant="dark" expand="lg" fixed="top" className="px-3">
      <Navbar.Brand href="#home" className="d-flex align-items-center">
        <i className="fas fa-gem me-2"></i>
        <span className="brand-text">StonArts<span className="text-warning">&</span>Works</span>
      </Navbar.Brand>
      
      <Navbar.Toggle aria-controls="basic-navbar-nav" />
      <Navbar.Collapse id="basic-navbar-nav">
        <Nav className="ms-auto">
          <Nav.Link href="#home">Home</Nav.Link>
          <Nav.Link href="#about">About</Nav.Link>
          <Nav.Link href="#products">Products</Nav.Link>
          <Nav.Link href="#services">Services</Nav.Link>
          <Nav.Link href="#contact">Contact</Nav.Link>
          
          {user ? (
            <div className="d-flex align-items-center">
              {user.role === 'admin' && (
                <Button variant="outline-warning" className="me-2" onClick={onAdminClick}>
                  <i className="fas fa-cog me-1"></i>Admin
                </Button>
              )}
              <span className="text-light me-3">Welcome, {user.username}</span>
              <Button variant="outline-light" onClick={onLogout}>
                Logout
              </Button>
            </div>
          ) : (
            <Button variant="outline-light" onClick={onLoginClick}>
              Login
            </Button>
          )}
        </Nav>
      </Navbar.Collapse>
    </Navbar>
  );
};

export default Header;