import React from "react";
import { Container, Row, Col, Button } from "react-bootstrap";
import about from '../assets/images/about.jpg'

const About = () => {
  return (
    <div 
      style={{
        backgroundColor: "#f3f3f3",
        padding: "60px 0",
      }}
    >
    
      <Container>
        <Row className="align-items-center">
          
          {/* Left Content */}
          <Col md={6}>
            <h1
              style={{
                fontSize: "35px",
                fontWeight: "700",
                lineHeight: "1.3",
                marginBottom: "20px",
              }}
            >
           We specialize in stylish and high-quality clothing, combining modern trends with comfort to bring you fashion that fits your lifestyle.
            </h1>

            <p
              style={{
                fontSize: "16px",
                color: "#6c757d",
                marginBottom: "30px",
              }}
            >
             With modern fashion and quality fabrics to create stylish outfits that bring comfort and confidence to your lifestyle.
            </p>

            <Button
              style={{
                backgroundColor: "black",
                border: "none",
                padding: "12px 28px",
                borderRadius: "30px",
                fontWeight: "500",
              }}
            >
              About CozyCorner
            </Button>
          </Col>

          {/* Right Image */}
          <Col md={6}>
            <div
              style={{
                borderRadius: "10px",
                overflow: "hidden",
              }}
            >
              <img
                src={about}
                alt="Dining Room"
                style={{
                  width: "100%",
                  height: "auto",
                  borderRadius: "10px",
                }}
              />
            </div>
          </Col>

        </Row>
      </Container>
    </div>
  );
};

export default About;