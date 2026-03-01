import React from "react";
import { Container, Row, Col, Form, Button } from "react-bootstrap";
import { FaMapMarkerAlt, FaEnvelope, FaPhone, FaTwitter, FaFacebookF, FaLinkedinIn, FaInstagram } from "react-icons/fa";

const Footer = () => {
  return (
    <div
      style={{
        backgroundColor: "#3f4a52",
        color: "white",
        paddingTop: "50px",
        marginTop: "50px"
      }}
    >
      <Container>

        <Row>

          {/* Get In Touch */}
          <Col md={3}>
            <h5 style={{ fontWeight: "bold", marginBottom: "20px" }}>
              GET IN TOUCH
            </h5>

            <p style={{ color: "#ddd", fontSize: "14px" }}>
            YAA Clothing offers modern style with premium comfort. Designed for everyday fashion with quality fabrics and timeless designs.
            </p>

            <p>
              <FaMapMarkerAlt style={{ color: "#ffc107", marginRight: "10px" }} />
              Gahu Hiwra Square, Kanhan, Nagpur, Maharashtra, India
            </p>

            <p>
              <FaEnvelope style={{ color: "#ffc107", marginRight: "10px" }} /><a style={{color: "#fff",textDecoration:"none"}} href="mailto:support@yaafashion.com">
              yaaclothings@gmail.com
              </a>
              
            </p>
            <p>
              <FaInstagram style={{ color: "#ffc107", marginRight: "10px" }} /><a style={{color: "#fff",textDecoration:"none"}} href="https://www.instagram.com/accounts/login/?next=%2Fyaaclothing.in&source=omni_redirect">
              @yaaclothing.in
              </a>
              
            </p>

            <p>
              <FaPhone style={{ color: "#ffc107", marginRight: "10px" }} />
              +91 7972411466/ 9850675700
            </p>
          </Col>


          {/* Quick Shop */}
          <Col md={3}>
            <h5 style={{ fontWeight: "bold", marginBottom: "20px" }}>
              QUICK SHOP
            </h5>

            <p>› Home</p>
            <p>› About</p>
            <p>› Products</p>
            <p>› Features</p>
            <p>› Style</p>
            <p>› Contact Us</p>
          </Col>


          {/* My Account */}
          <Col md={3}>
            <h5 style={{ fontWeight: "bold", marginBottom: "20px" }}>
              MY ACCOUNT
            </h5>

            <p>› Home</p>
            <p>› About</p>
            <p>› Products</p>
            <p>› Features</p>
            <p>› Style</p>
            <p>› Contact Us</p>
          </Col>


          {/* Newsletter */}
          <Col md={3}>
            <h5 style={{ fontWeight: "bold", marginBottom: "20px" }}>
              NEWSLETTER
            </h5>

            <p style={{ color: "#ddd" }}>
            Subscribe to YAA Clothing and be the first to know about new collections, discounts, and exclusive deals.
            </p>


            {/* <div style={{ display: "flex" }}>
              <Form.Control
                type="email"
                placeholder="Your Email Address"
                style={{
                  borderRadius: "0px",
                  border: "none"
                }}
              />

              <Button
                style={{
                  backgroundColor: "#ffc107",
                  border: "none",
                  borderRadius: "0px",
                  color: "black",
                  padding: "10px 15px"
                }}
              >
                Sign Up
              </Button>
            </div> */}


            <h6 style={{ marginTop: "25px" }}>FOLLOW US</h6>

            <div style={{ display: "flex", gap: "10px" }}>

              <div style={iconBox}>
                <FaTwitter />
              </div>

              <div style={iconBox}>
                <FaFacebookF />
              </div>

              <div style={iconBox}>
                <FaLinkedinIn />
              </div>

              <div style={iconBox}>
                <FaInstagram />
              </div>

            </div>

          </Col>

        </Row>


        {/* Bottom Line */}

        <hr style={{ marginTop: "40px", borderColor: "#777" }} />

        <Row>

          <Col md={6}>
            <p style={{ fontSize: "14px" }}>
              ©2026 Yaa-Clothing. All Rights Reserved
              <br />
           
            </p>
          </Col>


          

        </Row>

      </Container>
    </div>
  );
};


const iconBox = {
  backgroundColor: "#ffc107",
  color: "black",
  padding: "10px",
  width: "40px",
  height: "40px",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  cursor: "pointer"
};

export default Footer;