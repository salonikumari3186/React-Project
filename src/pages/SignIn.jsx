import { useState } from "react";
import {
  Container,
  Row,
  Col,
  Form,
  Button,
} from "react-bootstrap";

// import "../scss/SignIn.scss";

function SignIn() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState("");

  const validateForm = () => {
    let newErrors = {};

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!email.trim()) {
      newErrors.email = "Email is required";
    } else if (!emailRegex.test(email)) {
      newErrors.email = "Enter a valid email address";
    }

    if (!password.trim()) {
      newErrors.password = "Password is required";
    } else if (password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSuccess("");

    if (validateForm()) {
      setSuccess("Sign In successful!");
      console.log("Email:", email);
    }
  };

  return (
    <div className="sign-in-page">
      <Container>

        <div className="shop-page-title text-center">
            <h2>Account</h2>
            <p>
            <span>Home</span> &gt; Login
            </p>
        </div>

        {/* Heading */}
        <div className="sign-in-heading text-center">
          <h2>
            Sign In
            <br />
            To Your Account
          </h2>

          <p>
            Lorem ipsum dolor, sit amet consectetur adipisicing elit.
            <br />
            Sit aliquid, Non distinctio vel iste.
          </p>
        </div>

        {/* Main Section */}
        <Row className="sign-in-content">

          {/* Left Side */}
          <Col md={6} className="sign-in-form">

            <Form onSubmit={handleSubmit} noValidate>

              <Form.Group className="mb-3">
                <Form.Control
                  type="email"
                  placeholder="Email*"
                  value={email}
                  isInvalid={!!errors.email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setErrors((prev) => ({
                      ...prev,
                      email: "",
                    }));
                    setSuccess("");
                  }}
                />

                <Form.Control.Feedback type="invalid">
                  {errors.email}
                </Form.Control.Feedback>
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Control
                  type="password"
                  placeholder="Password*"
                  value={password}
                  isInvalid={!!errors.password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setErrors((prev) => ({
                      ...prev,
                      password: "",
                    }));
                    setSuccess("");
                  }}
                />

                <Form.Control.Feedback type="invalid">
                  {errors.password}
                </Form.Control.Feedback>
              </Form.Group>

              <Button type="submit" className="sign-in-btn">
                SIGN IN
              </Button>

              <div className="forgot-password">
                <a href="#forgot-password">
                  FORGOTTEN YOUR PASSWORD?
                </a>
              </div>

              {success && (
                <p className="success-message">
                  {success}
                </p>
              )}

            </Form>
          </Col>

          {/* Right Side */}
          <Col md={6} className="create-account">

            <h5>DON'T HAVE AN ACCOUNT?</h5>

            <p>
              Add items to your wishlist get personalised recommendations
              <br />
              check out more quickly track your orders register
            </p>

            <Button
              className="create-account-btn"
              onClick={() => console.log("Create Account")}
            >
              CREATE ACCOUNT
            </Button>

          </Col>

        </Row>
      </Container>
    </div>
  );
}

export default SignIn;