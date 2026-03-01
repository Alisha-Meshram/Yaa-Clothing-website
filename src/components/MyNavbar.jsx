import React from "react";
import { Navbar, Nav, Container, NavDropdown } from "react-bootstrap";
import { FaSearch, FaHeart, FaUser, FaShoppingBag } from "react-icons/fa";
import logo from "../assets/images/logo.png";

const MyNavbar = () => {
  return (
    <Navbar
      expand="lg"
      sticky="top"
      style={{
        backgroundColor: "#f3f3f3",
        borderBottom: "1px solid #ddd"
      }}
    >
      <Container fluid>

        {/* Mobile Logo */}
        <Navbar.Brand className="d-lg-none">
          <img
            src={logo}
            alt="logo"
            style={{ height: "30px" }}
          />
        </Navbar.Brand>

        {/* Hamburger Button */}
        <Navbar.Toggle />

        <Navbar.Collapse>

          {/* Left Menu */}
          <Nav
            className="me-auto"
            style={{
              gap: "20px",
              fontSize: "15px"
            }}
          >
            <Nav.Link href="#home" style={{ color: "black" }}>
          
    Home
  
             
            </Nav.Link>

            <Nav.Link href="#about" style={{ color: "black" }}>
           About
            
            </Nav.Link>

            <Nav.Link href="#product" style={{ color: "black" }}>
              Product
            </Nav.Link>

            <Nav.Link style={{ color: "black" }}>
              Contact
            </Nav.Link>

            <Nav.Link
              style={{
                color: "red",
                fontWeight: "bold"
              }}
            >
              Sale
            </Nav.Link>

          </Nav>


          {/* Center Logo Desktop */}
          <Navbar.Brand
            className="mx-auto d-none d-lg-block"
            style={{
              position: "absolute",
              left: "50%",
              transform: "translateX(-50%)"
            }}
          >
            <img
              src={logo}
              alt="logo"
              style={{ height: "35px" }}
            />
          </Navbar.Brand>


          {/* Right Icons */}
          <Nav
            style={{
              display: "flex",
              alignItems: "center",
              gap: "20px"
            }}
          >

            <FaSearch style={{ cursor: "pointer" }} />

            <FaHeart style={{ cursor: "pointer" }} />

            <FaUser style={{ cursor: "pointer" }} />

           

            <div style={{ display: "flex", gap: "5px" }}>
              <FaShoppingBag />
              <span>0</span>
            </div>

          </Nav>

        </Navbar.Collapse>

      </Container>
    </Navbar>
  );
};

export default MyNavbar;