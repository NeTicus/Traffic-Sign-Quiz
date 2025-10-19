import { useState } from "react";
import { Container, Card, Form, Button, Alert } from "react-bootstrap";
import { signUp } from "../utils/auth";

// SignUp component to create a new user account
export default function SignUp({ onSignedIn, goToSignIn }) {
  // State to store input values and any errors
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  // Function to handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    try {
      // Call signUp function from utils/auth to register the user
      signUp(username.trim(), password);
      // Notify component that the user has signed in successfully
      onSignedIn();
    } catch (err) {
      // If an error occurs (e.g., username taken), set the error state
      setError(err.message);
    }
  };

  return (
    // Center the card vertically and horizontally
    <Container className="d-flex justify-content-center align-items-center vh-100">
      <Card style={{ maxWidth: "400px", width: "100%" }}>
        <Card.Body>
          <Card.Title className="text-center mb-4">Create Account</Card.Title>
          {error && <Alert variant="danger">{error}</Alert>}
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3" controlId="formUsername">
              <Form.Label>Username</Form.Label>
              <Form.Control
                type="text"
                placeholder="Enter username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3" controlId="formPassword">
              <Form.Label>Password</Form.Label>
              <Form.Control
                type="password"
                placeholder="Enter password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </Form.Group>

            <Button variant="primary" type="submit" className="w-100">
              Sign Up
            </Button>
          </Form>

          <div className="text-center mt-3">
            Already have an account?{" "}
            <Button variant="link" onClick={goToSignIn}>
              Sign In
            </Button>
          </div>
        </Card.Body>
      </Card>
    </Container>
  );
}
