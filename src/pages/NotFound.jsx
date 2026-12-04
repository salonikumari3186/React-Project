import {
  Container,
  Button,
} from "react-bootstrap";

import { Link } from "react-router-dom";

function NotFound() {
  return (
    <Container className="py-5 text-center">
      <h1 className="display-1  text-danger fw-bold mb-3">
        404
      </h1>

      <h2 className="fw-bold mb-3">
        Page Not Found!
      </h2>

      <p className="text-secondary mb-4">
        Sorry, the page you are looking for does not exist
        or has been moved.
      </p>

      <Button
        as={Link}
        to="/"
        variant="danger"
      >
        Back To Home
      </Button>
    </Container>
  );
}

export default NotFound;