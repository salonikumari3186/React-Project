import React from "react";
import { Navbar, Nav, Container } from "react-bootstrap";
import { NavLink } from "react-router-dom";
// import "./Navigation.css";

function Navigation({ onHomeStyleChange }) {
  return (
    <Navbar bg="white" expand="lg" className="border-bottom py-3">
      <Container>
        <Navbar.Toggle aria-controls="main-navbar" />

        <Navbar.Collapse id="main-navbar">
          <Nav className="mx-auto main-menu">
            <div className="menu-item">
              <NavLink to="/">HOME</NavLink>

              <div className="submenu">
                <NavLink to="/" onClick={() => onHomeStyleChange(0)}>
                  Home Style 01
                </NavLink>

                <NavLink to="/" onClick={() => onHomeStyleChange(1)}>
                  Home Style 02
                </NavLink>

                <NavLink to="/" onClick={() => onHomeStyleChange(2)}>
                  Home Style 03
                </NavLink>

                <NavLink to="/" onClick={() => onHomeStyleChange(3)}>
                  Home Style 04
                </NavLink>
              </div>
            </div>

            <div className="menu-item">
              <NavLink to="/about">PAGES</NavLink>

              <div className="mega-menu">
                <div className="mega-column">
                  <h6>Inner Pages</h6>
                  <NavLink to="/about">About Us</NavLink>
                  <NavLink to="/portfolio">Portfolio</NavLink>
                  <NavLink to="/portfolio">Portfolio - 02</NavLink>
                  <NavLink to="/portfolio">Portfolio Details</NavLink>
                  <NavLink to="/faq">FAQ</NavLink>
                </div>

                <div className="mega-column">
                  <h6>Inner Pages</h6>
                  <NavLink to="/google-map-location">
                    Google Map Locations
                  </NavLink>
                  <NavLink to="/404">404</NavLink>
                  <NavLink to="/contact">Contact</NavLink>
                  <NavLink to="/coming-soon">Coming Soon</NavLink>
                </div>

                <div className="mega-column">
                  <h6>Shop Pages</h6>
                  <NavLink to="/shop">Shop</NavLink>
                  <NavLink to="/shop-grid">Shop Grid</NavLink>
                  <NavLink to="/shop-left-sidebar">Shop Left sidebar</NavLink>
                  <NavLink to="/shop-right-sidebar">Shop Right sidebar</NavLink>
                  <NavLink to="/shop-details">Shop details</NavLink>
                </div>

                <div className="mega-column">
                  <h6>Blog Pages</h6>
                  <NavLink to="/news">News</NavLink>
                  <NavLink to="/news-grid">News Grid</NavLink>
                  <Nav.Link as={NavLink} to="/blog-left-sidebar">BLOG LEFT SIDEBAR</Nav.Link>
                  <NavLink to="/news-right-sidebar">News Right Sidebar</NavLink>
                  <NavLink to="/news-details">News Details</NavLink>
                </div>

                {/* <div className="menu-item">
                  <NavLink to="/news">NEWS</NavLink>

                  <div className="submenu">

                    <NavLink to="/news">News Grid</NavLink>
                    <NavLink to="/news-left-sidebar">News Left Sidebar</NavLink>
                    <NavLink to="/news-right-sidebar">News Right Sidebar</NavLink>
                    <NavLink to="/news-details">News Details</NavLink>
                  </div>
                </div>  */}

                {/* <div className="menu-item">
                  <NavLink to="/news">Blog Page</NavLink>

                  <div className="submenu">

                    <NavLink to="/news">News Grid</NavLink>
                    <NavLink to="/news-left-sidebar">News Left Sidebar</NavLink>
                    <NavLink to="/news-right-sidebar">News Right Sidebar</NavLink>
                    <NavLink to="/news-details">News Details</NavLink>
                  </div>
                </div>  */}
              </div>
            </div>

            {/* SHOP */}

            <div className="menu-item">
              <NavLink to="/shop">SHOP</NavLink>

              <div className="submenu">
                <NavLink to="/shop">Shop List</NavLink>
                <NavLink to="/shop-grid">Shop Grid</NavLink>
                <NavLink to="/shop-left-sidebar">Shop Left Sidebar</NavLink>
                <NavLink to="/shop-right-sidebar">Shop Right Sidebar</NavLink>
                <NavLink to="/shop-details">Shop Details</NavLink>

                {/* OTHER PAGES */}
                <div className="submenu-item">
                  <NavLink to="/cart">
                    Other Pages <span>›</span>
                  </NavLink>

                  <div className="sub-submenu">
                    <NavLink to="/cart">Cart</NavLink>
                    <NavLink to="/wishlist">Wishlist</NavLink>
                    <NavLink to="/checkout">Checkout</NavLink>
                    <NavLink to="/my-account">My Account</NavLink>
                    <NavLink to="/track-order">Track Order</NavLink>
                    <NavLink to="/sign-in">Sign In</NavLink>
                    <NavLink to="/register">Register</NavLink>
                  </div>
                </div>
              </div>
            </div>

            <div className="menu-item">
              <NavLink to="/portfolio">PORTFOLIO</NavLink>
              <div className="submenu">
                <NavLink to="/portfolio">Portfolio</NavLink>
                <NavLink to="/portfolio">Portfolio -02</NavLink>
                <NavLink to="/portfolioDetails">Portfolio Details</NavLink>
              </div>
            </div>

            <div className="menu-item">
              <NavLink to="/news">NEWS</NavLink>
              <div className="submenu">
                <NavLink to="/news">News</NavLink>
                <NavLink to="/news-grid">News Grid</NavLink>
                <NavLink to="/blog-left-sidebar">News Left Sidebar</NavLink>
                <NavLink to="/news-right-sidebar">News Right Sidebar</NavLink>
                <NavLink to="/news-details">News Details</NavLink>
              </div>
            </div>

            <div className="menu-item">
              <NavLink to="/contact">CONTACT</NavLink>
            </div>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default Navigation;
