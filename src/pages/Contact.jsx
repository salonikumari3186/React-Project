import { Container, Row, Col, Form, Button } from "react-bootstrap";
import { Link } from "react-router-dom";
import { Formik } from "formik";
import * as Yup from "yup";

import {
  FiMapPin,
  FiPhone,
  FiMail,
  FiActivity
} from "react-icons/fi";

// import "../scss/Contact.scss";

// Yup Validation Schema
const validationSchema = Yup.object({
  name: Yup.string()
    .trim()
    .required("Name is required"),

  email: Yup.string()
    .email("Enter a valid email address")
    .required("Email is required"),

  phone: Yup.string()
    .matches(/^[0-9]{10}$/, "Enter a valid 10 digit phone number")
    .required("Phone number is required"),

  title: Yup.string()
    .trim()
    .required("Title is required"),

  message: Yup.string()
    .trim()
    .min(10, "Message must be at least 10 characters")
    .required("Message is required")
});

function Contact() {
  const contactInfo = [
    {
      icon: <FiMapPin />,
      title: "Email Address",
      line1: "info@webmail.com",
      line2: "jobs@webexample.com"
    },
    {
      icon: <FiPhone />,
      title: "Phone Number",
      line1: "+1234-567 890",
      line2: "+09876-543 210"
    },
    {
      icon: <FiMail />,
      title: "Email & Web",
      line1: "info@webmail.com",
      line2: "jobs@webexample.com"
    },
    {
      icon: <FiActivity />,
      title: "Opening Hours",
      line1: "Fri to Wed: 6:00 Am to 8:00 Pm",
      line2: "Thursday - Off"
    }
  ];

  return (
    <div className="contact-page">

      {/* Page Heading */}
      <div className="contact-top-header">
        <Container>
          <div className="contact-breadcrumb text-center">
            <h4>Contact Us</h4>

            <p>
              <Link to="/">Home</Link>
              <span>›</span>
              <span>Contact Us</span>
            </p>
          </div>
        </Container>
      </div>

      {/* Contact Information */}
      <Container>

        <Row className="contact-info-row">

          {contactInfo.map((item, index) => (
            <Col md={3} key={index}>
              <div className="contact-info-box">

                <div className="contact-icon">
                  {item.icon}
                </div>

                <h5>{item.title}</h5>

                <p>
                  {item.line1}
                  <br />
                  {item.line2}
                </p>

              </div>
            </Col>
          ))}

        </Row>

        {/* Google Map */}
        <div className="contact-map">
          <iframe
            title="Brooklyn Botanic Garden Map"
            src="https://maps.google.com/maps?q=Brooklyn%20Botanic%20Garden%20Shop%2C%20900%20Washington%20Ave%2C%20Brooklyn%2C%20NY&t=&z=14&ie=UTF8&iwloc=&output=embed"
            width="100%"
            height="365"
            style={{ border: 0 }}
            loading="lazy"
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>

        {/* Contact Form Heading */}
        <div className="contact-form-heading text-center">
          <h4>Need Our Help! Please Send an Email.</h4>
        </div>

        {/* Contact Form */}
        <Formik
          initialValues={{
            name: "",
            email: "",
            phone: "",
            title: "",
            message: ""
          }}
          validationSchema={validationSchema}
          onSubmit={(values, { resetForm }) => {
            console.log("Contact Form Data:", values);
            alert("Your message has been submitted successfully!");
            resetForm();
          }}
        >
          {({
            values,
            errors,
            touched,
            handleChange,
            handleBlur,
            handleSubmit
          }) => (
            <Form
              onSubmit={handleSubmit}
              noValidate
              className="contact-form"
            >

              <Row>

                {/* Left Fields */}
                <Col md={4}>

                  <Form.Group className="contact-field">
                    <Form.Control
                      type="text"
                      name="name"
                      placeholder="Name:"
                      value={values.name}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      isInvalid={touched.name && !!errors.name}
                    />

                    <Form.Control.Feedback type="invalid">
                      {errors.name}
                    </Form.Control.Feedback>
                  </Form.Group>

                  <Form.Group className="contact-field">
                    <Form.Control
                      type="email"
                      name="email"
                      placeholder="Email:"
                      value={values.email}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      isInvalid={touched.email && !!errors.email}
                    />

                    <Form.Control.Feedback type="invalid">
                      {errors.email}
                    </Form.Control.Feedback>
                  </Form.Group>

                  <Form.Group className="contact-field">
                    <Form.Control
                      type="text"
                      name="phone"
                      placeholder="Phone Number:"
                      value={values.phone}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      isInvalid={touched.phone && !!errors.phone}
                    />

                    <Form.Control.Feedback type="invalid">
                      {errors.phone}
                    </Form.Control.Feedback>
                  </Form.Group>

                  <Form.Group className="contact-field">
                    <Form.Control
                      type="text"
                      name="title"
                      placeholder="Your Title:"
                      value={values.title}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      isInvalid={touched.title && !!errors.title}
                    />

                    <Form.Control.Feedback type="invalid">
                      {errors.title}
                    </Form.Control.Feedback>
                  </Form.Group>

                </Col>

                {/* Right Message Field */}
                <Col md={8}>

                  <Form.Group className="contact-message-field">

                    <Form.Control
                      as="textarea"
                      rows={7}
                      name="message"
                      placeholder="Enter message"
                      value={values.message}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      isInvalid={touched.message && !!errors.message}
                    />

                    <Form.Control.Feedback type="invalid">
                      {errors.message}
                    </Form.Control.Feedback>

                  </Form.Group>

                </Col>

              </Row>

              {/* Submit Button */}
              <Button type="submit" className="contact-submit-btn">
                SEND MESSAGE
              </Button>

            </Form>
          )}
        </Formik>

      </Container>

      
      {/* <footer className="contact-footer">

        <div className="contact-footer-navbar">
          <Container>
            <Row className="align-items-center">

              <Col md={4}>
                <Link to="/" className="contact-footer-logo">
                  fiama<span>.</span>
                </Link>
              </Col>

              <Col md={8}>
                <nav className="contact-footer-links">
                  <Link to="/">HOME</Link>
                  <Link to="/pages">PAGES</Link>
                  <Link to="/shop">SHOP</Link>
                  <Link to="/portfolio">PORTFOLIO</Link>
                  <Link to="/news">NEWS</Link>
                  <Link to="/contact">CONTACT</Link>
                </nav>
              </Col>

            </Row>
          </Container>
        </div>

      </footer> */}

    </div>
  );
}

export default Contact;