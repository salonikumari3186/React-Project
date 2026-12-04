import React from "react";
import { Container, Row, Col } from "react-bootstrap";
// import "./BrandLogos.css";

import logo1 from "../assets/Logos/florist.png";
import logo2 from "../assets/Logos/Nature.png";
import logo3 from "../assets/Logos/AN.png";
import logo4 from "../assets/Logos/CS.png";
import logo5 from "../assets/Logos/Nature.png";
import logo6 from "../assets/Logos/florist.png";

function BrandLogos() {
  const brands = [logo1, logo2, logo3, logo4, logo5, logo6];     



  return (
    <Container className="brand-section py-5">
      <Row className="align-items-center text-center">
        {brands.map((brand, index) => (
          <Col xs={6} md={2} key={index} className="mb-3">
            <img src={brand} alt="Brand Logo" className="brand-image" />
          </Col>
        ))}
      </Row>
    </Container>
  );
}

export default BrandLogos;
