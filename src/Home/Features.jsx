import React from "react";
import { Container, Row, Col } from "react-bootstrap";

const Features = () => {
  return (
    <Container
      fluid
      style={{
        padding: "60px 80px",
        backgroundColor: "#f8f9fa"
      }}
    >
      <Row>

        {/* Free Shipping */}

        <Col md={3}>
          <div
            style={{
              backgroundColor: "white",
              padding: "25px",
              textAlign: "center",
              borderRadius: "10px",
              boxShadow: "0px 4px 15px rgba(0,0,0,0.05)"
            }}
          >
            <img
              src="https://cdn-icons-png.flaticon.com/512/3144/3144456.png"
              alt="shipping"
              style={{
                width: "60px",
                marginBottom: "15px"
              }}
            />

            <h5
              style={{
                fontWeight: "600"
              }}
            >
              Free Shipping
            </h5>

            <p
              style={{
                color: "gray",
                fontSize: "14px"
              }}
            >
              Free delivery on every order.
              Fast and secure shipping.
            </p>

          </div>
        </Col>



        {/* 24/7 Available */}

        <Col md={3}>
          <div
            style={{
              backgroundColor: "white",
              padding: "25px",
              textAlign: "center",
              borderRadius: "10px",
              boxShadow: "0px 4px 15px rgba(0,0,0,0.05)"
            }}
          >

            <img
              src="https://cdn-icons-png.flaticon.com/512/3059/3059518.png"
              alt="support"
              style={{
                width: "60px",
                marginBottom: "15px"
              }}
            />

            <h5
              style={{
                fontWeight: "600"
              }}
            >
              24/7 Available
            </h5>

            <p
              style={{
                color: "gray",
                fontSize: "14px"
              }}
            >
              Support available anytime.
              We are here to help you.
            </p>

          </div>
        </Col>



        {/* Secure Payment */}

        <Col md={3}>
          <div
            style={{
              backgroundColor: "white",
              padding: "25px",
              textAlign: "center",
              borderRadius: "10px",
              boxShadow: "0px 4px 15px rgba(0,0,0,0.05)"
            }}
          >

            <img
              src="https://cdn-icons-png.flaticon.com/512/633/633611.png"
              alt="payment"
              style={{
                width: "60px",
                marginBottom: "15px"
              }}
            />

            <h5
              style={{
                fontWeight: "600"
              }}
            >
              Secure Payment
            </h5>

            <p
              style={{
                color: "gray",
                fontSize: "14px"
              }}
            >
              Safe online transactions.
              100% secure payment.
            </p>

          </div>
        </Col>



        {/* Quality Product */}

        <Col md={3}>
          <div
            style={{
              backgroundColor: "white",
              padding: "25px",
              textAlign: "center",
              borderRadius: "10px",
              boxShadow: "0px 4px 15px rgba(0,0,0,0.05)"
            }}
          >

            <img
              src="https://cdn-icons-png.flaticon.com/512/1828/1828884.png"
              alt="quality"
              style={{
                width: "60px",
                marginBottom: "15px"
              }}
            />

            <h5
              style={{
                fontWeight: "600"
              }}
            >
              Best Quality
            </h5>

            <p
              style={{
                color: "gray",
                fontSize: "14px"
              }}
            >
              Premium quality products.
              Trusted by customers.
            </p>

          </div>
        </Col>


      </Row>
    </Container>
  );
};

export default Features;