


import { Container, Row, Col, Nav, Button } from "react-bootstrap";
import { Link } from "react-router-dom";

import {
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaFacebookF,
  FaTwitter,
  FaPinterestP,
  FaInstagram,
  FaCcVisa,
  FaCcPaypal,
  FaCcMastercard,
  FaCcAmex,
  FaCcDiscover,
  FaAngleUp,
} from "react-icons/fa";

// import "../scss/Footer.scss";

const footerGroups = [
  {
    title: "MY ACCOUNT",
    links: [
      ["My account", "/account"],
      ["Checkout", "/checkout"],
      ["Contact us", "/contact"],
      ["Shopping Cart", "/cart"],
      ["Wishlist", "/wishlist"],
    ],
  },
  {
    title: "QUICK LINKS",
    links: [
      ["Store Location", "/location"],
      ["Orders Tracking", "/account"],
      ["Size Guide", "/shop"],
      ["My account", "/account"],
      ["FAQs", "/faq"],
    ],
  },
  {
    title: "INFORMATION",
    links: [
      ["Privacy Page", "/privacy"],
      ["About us", "/about"],
      ["Careers", "/about"],
      ["Delivery Information", "/about"],
      ["Term & Conditions", "/about"],
    ],
  },
  {
    title: "CUSTOMER SERVICE",
    links: [
      ["Shipping Policy", "/about"],
      ["Help & Contact Us", "/contact"],
      ["Returns & Refunds", "/about"],
      ["Online Stores", "/shop"],
      ["Terms and Conditions", "/about"],
    ],
  },
];

const contactDetails = [
  {
    icon: <FaMapMarkerAlt />,
    text: "Brooklyn, New York, United States",
  },
  {
    icon: <FaPhoneAlt />,
    text: "+0123-456789",
  },
  {
    icon: <FaEnvelope />,
    text: "example@example.com",
  },
];

const paymentIcons = [
  <FaCcVisa key="visa" />,
  <FaCcPaypal key="paypal" />,
  <FaCcMastercard key="mastercard" />,
  <FaCcAmex key="amex" />,
  <FaCcDiscover key="discover" />,
];

const socialLinks = [
  { icon: <FaFacebookF />, label: "Facebook" },
  { icon: <FaTwitter />, label: "Twitter" },
  { icon: <FaPinterestP />, label: "Pinterest" },
  { icon: <FaInstagram />, label: "Instagram" },
];

function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="fiama-footer">
      <Container fluid className="fiama-footer-container">
        <Row className="footer-main-row g-4">

          {/* Footer Link Groups */}
          {footerGroups.map((group) => (
            <Col xl={2} lg={2} md={4} sm={6} key={group.title}>
              <h5>{group.title}</h5>

              <Nav className="footer-nav flex-column">
                {group.links.map(([label, path]) => (
                  <Nav.Link
                    as={Link}
                    to={path}
                    key={`${label}-${path}`}
                    className="footer-nav-link"
                  >
                    {label}
                  </Nav.Link>
                ))}
              </Nav>
            </Col>
          ))}

          {/* About Our Shop */}
          <Col xl={4} lg={4} md={8} sm={12}>
            <h5>ABOUT OUR SHOP</h5>

            <p className="footer-about">
              Lorem ipsum dolor sit amet, consectetur adipisicing elit,
              sed do eiusmod incididunt ut labore et dolore.
            </p>

            {/* Contact Details */}
            <div className="footer-contact">
              {contactDetails.map((item) => (
                <p key={item.text}>
                  {item.icon}
                  <span>{item.text}</span>
                </p>
              ))}
            </div>

            {/* Payment Methods */}
            <div className="footer-payments">
              {paymentIcons}
            </div>
          </Col>
        </Row>

        {/* Footer Bottom */}
        <div className="footer-bottom">
          <Row className="align-items-center">
            <Col md={6}>
              <p className="copyright">
                © 2026 - JUST FOR YOU
              </p>
            </Col>

            <Col md={6}>
              <Nav className="footer-social">
                {socialLinks.map((item) => (
                  <Nav.Link
                    as={Link}
                    to="/"
                    key={item.label}
                    aria-label={item.label}
                  >
                    {item.icon}
                  </Nav.Link>
                ))}
              </Nav>
            </Col>
          </Row>
        </div>
      </Container>

      {/* Back To Top */}
      <Button
        type="button"
        variant="light"
        className="footer-back-top"
        onClick={scrollToTop}
        aria-label="Back to top"
      >
        <FaAngleUp />
      </Button>
    </footer>
  );
}

export default Footer;