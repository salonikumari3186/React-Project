
import React from "react";
import { Container, Row, Col, Badge, Form, Button } from "react-bootstrap";
import { Link } from "react-router-dom";


import {
  FaSearch,
  FaHeart,
  FaShoppingCart,
  FaUser,
} from "react-icons/fa";

// import "../pages/Home.css";

function Header() {
  return (
    <Container className="py-4 border-bottom">
      <Row className="align-items-center">

        {/* Logo */}
        <Col md={3}>
          <Link to="/" className="text-decoration-none text-dark">
            <h2 className="fw-bold mb-0">
              f<span className="text-danger">i</span>ama
              <span className="text-danger">.</span>
            </h2>
          </Link>
        </Col>

        {/* Search Bar */}
        <Col md={5}>
          <div className="position-relative">
            <Form.Control
              type="text"
              placeholder="Search your products..."
              className="rounded-pill pe-5"
            />

            <Button
              variant="link"
              className="position-absolute top-50 end-0 translate-middle-y text-secondary border-0 text-decoration-none"
            >
              <FaSearch />
            </Button>
          </div>
        </Col>

        {/* Icons */}
        <Col md={4}>
          <div className="d-flex justify-content-end align-items-center gap-3">

            {/* Wishlist */}
            <Link to="/wishlist" className="header-icon">
              <FaHeart />
              <Badge bg="danger" pill className="icon-badge">
                2
              </Badge>
            </Link>

            {/* Cart */}
            <Link to="/cart" className="header-icon">
              <FaShoppingCart />
              <Badge bg="danger" pill className="icon-badge">
                1
              </Badge>
            </Link>

            {/* My Account */}
            <Link to="/my-account" className="header-icon">
              <FaUser />
            </Link>

          </div>
        </Col>

      </Row>
    </Container>
  );
}

export default Header;
