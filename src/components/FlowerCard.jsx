
import React from "react";
import { Container, Row, Col } from "react-bootstrap";

import flower1 from "../assets/image_flower1.jpg";
import flower2 from "../assets/image_flower2.jpg";
import flower3 from "../assets/image_flower3.jpg";

function FlowerCards() {
  const flowers = [
    { id: 1, image: flower1,  },
    { id: 2, image: flower2, },
    { id: 3, image: flower3,  },
  ];

  return (
    <Container className="py-5">
      <Row className="g-4">
        {flowers.map((flower) => (
          <Col md={4} key={flower.id}>
            <div className="flower-card">
              <img
                src={flower.image}
                alt={flower.title}
                className="img-fluid"
              />
              <div className="flower-card-content">
                <h4>{flower.title}</h4>
              </div>
            </div>
          </Col>
        ))}
      </Row>
    </Container>
  );
}

export default FlowerCards;
