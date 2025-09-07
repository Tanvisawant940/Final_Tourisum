// src/components/Header.jsx
import React from 'react';
import { Navbar, Nav, Container } from 'react-bootstrap';
import { Link } from 'react-router-dom';
// import './Header.css'; // Optional for custom styles

const Header = () => {
  return (
    <Navbar bg="light" expand="lg" className="shadow-sm py-3 border-radius">
      <Container>
        <Navbar.Brand as={Link} to="/" className="d-flex align-items-center">
          <img
            src="/src/assets/images/logo.jpg" // Replace this with your actual logo path
            alt="Logo"
            width="40"
            height="40"
            className="d-inline-block align-top me-2"
            style={{borderRadius:'20px'}}
          />
          <span className="fw-bold text-success">Welcome to Jharkhand</span>
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="main-navbar" />
        <Navbar.Collapse id="main-navbar">
          <Nav className="ms-auto">
            <Nav.Link as={Link} to="/">Home</Nav.Link>
            <Nav.Link as={Link} to="/culture">Culture</Nav.Link>
            <Nav.Link as={Link} to="/monuments">Monuments</Nav.Link>
            <Nav.Link as={Link} to="/festivals">Festivals</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Header;
