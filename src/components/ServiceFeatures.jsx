
import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import {
  FaTruck,
  FaMoneyBillWave,
  FaCreditCard,
  FaGift,
} from "react-icons/fa";

function ServiceFeatures() {
  return (
    <Container className="service-features">
      <Row className="align-items-center g-3">

        <Col xs={6} md={3}>
          <div className="d-flex align-items-center justify-content-center gap-2">
            <FaTruck size={35} />
            <div>
              <h6>Free shipping</h6>
              <p className="text-secondary mb-0">
                On all orders over $49.00
              </p>
            </div>
          </div>
        </Col>

        <Col xs={6} md={3}>
          <div className="d-flex align-items-center justify-content-center gap-2">
            <FaMoneyBillWave size={35} />
            <div>
              <h6>15 days returns</h6>
              <p className="text-secondary mb-0">
                Moneyback guarantee
              </p>
            </div>
          </div>
        </Col>

        <Col xs={6} md={3}>
          <div className="d-flex align-items-center justify-content-center gap-2">
            <FaCreditCard size={35} />
            <div>
              <h6>Secure checkout</h6>
              <p className="text-secondary mb-0">
                Protected by Paypal
              </p>
            </div>
          </div>
        </Col>

        <Col xs={6} md={3}>
          <div className="d-flex align-items-center justify-content-center gap-2">
            <FaGift size={35} />
            <div>
              <h6>Offer & gift here</h6>
              <p className="text-secondary mb-0">
                On all orders over
              </p>
            </div>
          </div>
        </Col>

      </Row>
    </Container>
  );
}

export default ServiceFeatures;
