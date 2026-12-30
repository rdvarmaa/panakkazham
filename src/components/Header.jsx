import React from 'react';
import { Navbar, Nav, Container, NavDropdown } from 'react-bootstrap';

function Header() {
  return (
    <Navbar id="navbar" expand="lg" variant="dark" bg="dark" fixed="top">
      <Container>
        <Navbar.Brand href="#">Panakkazhathidam</Navbar.Brand>
        <Navbar.Toggle aria-controls="navMenu" />
        <Navbar.Collapse id="navMenu">
          <Nav className="ms-auto">
            <Nav.Link href="#hero">Home</Nav.Link>
            <Nav.Link href="#about">About</Nav.Link>
            <Nav.Link href="#search">Search</Nav.Link>
            <Nav.Link href="#family-tree">Family Tree</Nav.Link>
            <NavDropdown title="More" id="nav-dropdown">
              <NavDropdown.Item href="#stats">Statistics</NavDropdown.Item>
              <NavDropdown.Item href="#timeline">Timeline</NavDropdown.Item>
              <NavDropdown.Item href="#stories">Stories</NavDropdown.Item>
              <NavDropdown.Item href="#magazines">Magazines</NavDropdown.Item>
              <NavDropdown.Item href="#gallery">Photo Gallery</NavDropdown.Item>
              <NavDropdown.Item href="#videos">Videos</NavDropdown.Item>
              <NavDropdown.Divider />
              <NavDropdown.Item href="#memorial">Memorial</NavDropdown.Item>
            </NavDropdown>
            <Nav.Link href="#contact">Contact</Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default Header;
