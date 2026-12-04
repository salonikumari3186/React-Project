import { useState } from "react";
import {
  Container,
  Row,
  Col,
  Form,
  Button
} from "react-bootstrap";
import { Link } from "react-router-dom";

// import "../scss/Register.scss";

function Register() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    confirmPassword: ""
  });

  const [consent, setConsent] = useState({
    marketing: false,
    privacy: false
  });

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value
    });

    setErrors({
      ...errors,
      [name]: ""
    });

    setSuccess("");
  };

  const handleConsent = (e) => {
    const { name, checked } = e.target;

    setConsent({
      ...consent,
      [name]: checked
    });

    setErrors({
      ...errors,
      [name]: ""
    });
  };

  const validateForm = () => {
    let newErrors = {};

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!formData.firstName.trim()) {
      newErrors.firstName = "First name is required";
    }

    if (!formData.lastName.trim()) {
      newErrors.lastName = "Last name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = "Enter a valid email address";
    }

    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = "Confirm password is required";
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    if (!consent.marketing) {
      newErrors.marketing = "Please select this consent";
    }

    if (!consent.privacy) {
      newErrors.privacy = "Please accept the privacy policy";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSuccess("");

    if (validateForm()) {
      setSuccess("Your account has been registered successfully!");

      console.log("Registration Data:", formData);
    }
  };

  return (
    <div className="register-page pb-5">

      {/* Top Account Header */}
      <div className="register-top-header">
        <Container>
          <div className="register-breadcrumb text-center">
            <h4>Account</h4>
            <p>
              <Link to="/">Home</Link>
              <span>›</span>
              <span>Register</span>
            </p>
          </div>
        </Container>
      </div>

      {/* Register Section */}
      <Container>

        <div className="register-heading text-center">
          <h2>
            Register
            <br />
            Your Account
          </h2>

          <p>
            Lorem ipsum dolor, sit amet consectetur adipisicing elit.
            <br />
            Sit aliquid, Non distinctio vel iste.
          </p>
        </div>

        <Row className="register-form-row">
          <Col md={12}>

            <Form onSubmit={handleSubmit} noValidate>

              {/* First Name */}
              <Form.Group className="register-group">
                <Form.Control
                  type="text"
                  name="firstName"
                  placeholder="First Name"
                  value={formData.firstName}
                  onChange={handleChange}
                  isInvalid={!!errors.firstName}
                />

                <Form.Control.Feedback type="invalid">
                  {errors.firstName}
                </Form.Control.Feedback>
              </Form.Group>

              {/* Last Name */}
              <Form.Group className="register-group">
                <Form.Control
                  type="text"
                  name="lastName"
                  placeholder="Last Name"
                  value={formData.lastName}
                  onChange={handleChange}
                  isInvalid={!!errors.lastName}
                />

                <Form.Control.Feedback type="invalid">
                  {errors.lastName}
                </Form.Control.Feedback>
              </Form.Group>

              {/* Email */}
              <Form.Group className="register-group">
                <Form.Control
                  type="email"
                  name="email"
                  placeholder="Email*"
                  value={formData.email}
                  onChange={handleChange}
                  isInvalid={!!errors.email}
                />

                <Form.Control.Feedback type="invalid">
                  {errors.email}
                </Form.Control.Feedback>
              </Form.Group>

              {/* Password */}
              <Form.Group className="register-group">
                <Form.Control
                  type="password"
                  name="password"
                  placeholder="Password*"
                  value={formData.password}
                  onChange={handleChange}
                  isInvalid={!!errors.password}
                />

                <Form.Control.Feedback type="invalid">
                  {errors.password}
                </Form.Control.Feedback>
              </Form.Group>

              {/* Confirm Password */}
              <Form.Group className="register-group">
                <Form.Control
                  type="password"
                  name="confirmPassword"
                  placeholder="Confirm Password*"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  isInvalid={!!errors.confirmPassword}
                />

                <Form.Control.Feedback type="invalid">
                  {errors.confirmPassword}
                </Form.Control.Feedback>
              </Form.Group>

              {/* Consent Checkboxes */}
              <div className="register-consent">

                <Form.Check
                  type="checkbox"
                  name="marketing"
                  checked={consent.marketing}
                  onChange={handleConsent}
                  label="I consent for Herboil processing my personal data in order to send personalized marketing material in accordance with the consent form and the privacy policy."
                  isInvalid={!!errors.marketing}
                />

                {errors.marketing && (
                  <small className="text-danger">
                    {errors.marketing}
                  </small>
                )}

                <Form.Check
                  type="checkbox"
                  name="privacy"
                  checked={consent.privacy}
                  onChange={handleConsent}
                  label={'By clicking "create account", I consent to the privacy policy.'}
                  isInvalid={!!errors.privacy}
                />

                {errors.privacy && (
                  <small className="text-danger">
                    {errors.privacy}
                  </small>
                )}

              </div>

              {/* Register Button */}
              <Button type="submit" className="register-btn">
                CREATE ACCOUNT
              </Button>

              {success && (
                <p className="register-success">
                  {success}
                </p>
              )}

            </Form>
          </Col>
        </Row>

      </Container>

     

    </div>
  );
}

export default Register;