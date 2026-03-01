import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import style1 from "../assets/images/style1.jpg"
import style2 from "../assets/images/style2.jpg"

const StyleSection = () => {
  return (
    <div style={{ padding: "60px 0", backgroundColor: "#f8f9fa" }}>
      <Container>
        
        {/* Heading */}
        <h2
          style={{
            fontWeight: "700",
            marginBottom: "40px",
          }}
        >
          What style do you prefer?
        </h2>

        <Row>
          
          {/* Left Card */}
          <Col md={6} className="mb-4">
            <div
              style={{
                position: "relative",
                overflow: "hidden",
                borderRadius: "10px",
                cursor: "pointer",
              }}
            >
              <img
                src={style1}
                alt="Bright Style"
                style={{
                  width: "100%",
                  height: "500px",
                  objectFit: "cover",
                  transition: "transform 0.5s ease",
                }}
              />

              <div
                style={{
                  position: "absolute",
                  top: "40px",
                  left: "40px",
                  color: "white",
                }}
              >
                <h1 style={{ fontWeight: "700" }}>
                  Mens,
                  <br />
                  Topwere
                </h1>

                <p
                  style={{
                    marginTop: "20px",
                    fontSize: "18px",
                    fontWeight: "500",
                  }}
                >
                  Shop now →
                </p>
              </div>
            </div>
          </Col>

          {/* Right Card */}
          <Col md={6} className="mb-4">
            <div
              style={{
                position: "relative",
                overflow: "hidden",
                borderRadius: "10px",
                cursor: "pointer",
              }}
            >
              <img
                src={style2}
                alt="Dark Style"
                style={{
                  width: "100%",
                  height: "500px",
                  objectFit: "cover",
                  filter: "brightness(70%)",
                }}
              />

              <div
                style={{
                  position: "absolute",
                  top: "40px",
                  left: "40px",
                  color: "white",
                }}
              >
                <h1 style={{ fontWeight: "700" }}>
                  Mens,
                  <br />
                 Bottomwere
                </h1>

                <p
                  style={{
                    marginTop: "20px",
                    fontSize: "18px",
                    fontWeight: "500",
                  }}
                >
                  Shop now →
                </p>
              </div>
            </div>
          </Col>

        </Row>
      </Container>
    </div>
  );
};

export default StyleSection;