
import React from "react";
import { Container, Row, Col, Card, Button } from "react-bootstrap";

import { ProductsData } from "../data/ProductsData";

function FeaturedProducts() {
  return (
    <Container className="py-5">

      {/* Heading */}
      <div className="text-center mb-5">
        <h2 className="fw-bold">Featured Products</h2>
        <p className="text-secondary">
          Our Popular Flowers
        </p>
      </div>

      {/* Products */}
      <Row>
        {ProductsData.map((product) => (
          <Col md={3} sm={6} xs={12} key={product.id} className="mb-4">

            <Card className="h-100 border-0 shadow-sm">

              <Card.Img
                variant="top"
                src={product.image}
                alt={product.name}
                style={{ height: "250px", objectFit: "cover" }}
              />

              <Card.Body className="text-center">

                <Card.Title>{product.name}</Card.Title>

                <h5 className="text-danger">
                  ₹{product.price}
                </h5>

                <Button variant="danger" className="rounded-pill px-4">
                  Add To Cart
                </Button>

              </Card.Body>

            </Card>

          </Col>
        ))}
      </Row>

    </Container>
  );
}

export default FeaturedProducts;
