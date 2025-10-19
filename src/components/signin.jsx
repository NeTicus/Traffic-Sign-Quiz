import { useState } from "react";
import { Container, Card, Form, Button, Alert } from "react-bootstrap";
import { signIn } from "../utils/auth";

// SignIn component to allow existing users to log in
export default function SignIn({ onSignedIn, goToSignUp }) {
  // State to store form input values and any errors
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  // Function to handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    try {
      // Call signIn function from utils/auth to authenticate the user
      signIn(username.trim(), password);
      // Notify component that the user has signed in successfully
      onSignedIn();
    } catch (err) {
      // If authentication fails, set the error state to display message
      setError(err.message);
    }
  };

  return (
    // Container to center the card vertically and horizontally
    <Container className="d-flex justify-content-center align-items-center vh-100">
      <Card style={{ maxWidth: "400px", width: "100%" }}>
        <Card.Body>
          <Card.Title className="text-center mb-4">Sign In</Card.Title>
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
              Sign In
            </Button>
          </Form>

          <div className="text-center mt-3">
            Don’t have an account?{" "}
            <Button variant="link" onClick={goToSignUp}>
              Sign Up
            </Button>
          </div>
        </Card.Body>
      </Card>
    </Container>
  );
}
