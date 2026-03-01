import React from "react";
import { Container, Row, Col, Card, Badge } from "react-bootstrap";
import black1 from "../assets/images/bottomwere/b1.png"
import black2 from "../assets/images/bottomwere/b2.png"
import black3 from "../assets/images/bottomwere/b3.png"

import lightblue1 from "../assets/images/bottomwere/i3.png"
import lightblue2 from "../assets/images/bottomwere/l1.png"

import blue1 from "../assets/images/bottomwere/blue1.png"
import blue2 from "../assets/images/bottomwere/blue2.png"
import blue3 from "../assets/images/bottomwere/blue3.png"
const products = [
  {
    id: 1,
    title: "V-Neck Pure Cotton T-Shirt",
    price: "$59.99",
    img:black1,
    badge: "HOT",
    badgeColor: "#f4a261",
  },
  {
    id: 2,
    title: "Polarized Sunglasses",
    price: "$79.99",
    oldPrice: "$99.99",
    img: black2,
    badge: "-20%",
    badgeColor: "#e63946",
  },
  {
    id: 3,
    title: "Ramie Shirt With Pockets",
    price: "$49.99 - $89.99",
    img:black3,
    badge: "-44%",
    badgeColor: "#e63946",
  },
  {
    id: 4,
    title: "Shoulder Straps Fitted Top",
    price: "$69.99",
    img:lightblue1,
  },
  {
    id: 5,
    title: "Classic Denim Jacket",
    price: "$129.99",
    img:blue1,
  },
  {
    id: 6,
    title: "Casual Summer Dress",
    price: "$89.99",
    img: blue2,
  },
  {
    id: 7,
    title: "Leather Handbag",
    price: "$149.99",
    img: blue3,
  },
  {
    id: 8,
    title: "Sneakers Sport Edition",
    price: "$119.99",
    img: lightblue2,
  },
];

const Product = () => {
  return (
    <div style={{ backgroundColor: "#f8f9fa", padding: "60px 0" }}>
      <Container>
        
        {/* Heading */}
        <h2
          style={{
            textAlign: "center",
            fontWeight: "700",
            marginBottom: "40px",
          }}
        >
          Our Products
        </h2>

        <Row>
          {products.map((product) => (
            <Col key={product.id} lg={3} md={4} sm={6} xs={12} className="mb-4">
              <Card
                style={{
                  border: "none",
                  borderRadius: "12px",
                  overflow: "hidden",
                  transition: "0.3s",
                }}
              >
                <div style={{ position: "relative" }}>
                  
                  {product.badge && (
                    <Badge
                      style={{
                        position: "absolute",
                        top: "10px",
                        left: "10px",
                        backgroundColor: product.badgeColor,
                        padding: "6px 10px",
                        borderRadius: "20px",
                        fontSize: "12px",
                      }}
                    >
                      {product.badge}
                    </Badge>
                  )}

                  <Card.Img
                    variant="top"
                    src={product.img}
                    style={{
                      height: "330px",
                      objectFit: "cover",
                    }}
                  />
                </div>

                <Card.Body>
                  <Card.Title style={{ fontSize: "16px" }}>
                    {product.title}
                  </Card.Title>

                  <div style={{ fontWeight: "600" }}>
                    {product.price}
                    {product.oldPrice && (
                      <span
                        style={{
                          textDecoration: "line-through",
                          color: "#6c757d",
                          marginLeft: "8px",
                          fontWeight: "400",
                        }}
                      >
                        {product.oldPrice}
                      </span>
                    )}
                  </div>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>

      </Container>
    </div>
  );
};

export default Product;