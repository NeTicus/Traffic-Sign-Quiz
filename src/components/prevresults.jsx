import { useEffect, useState } from "react";
import { Container, Card, Button, Row, Col } from "react-bootstrap";

// Component to display previous quiz results of the active user
export default function PrevResults({ setView }) {
  // State to store all quiz attempts for the current user
  const [attempts, setAttempts] = useState([]);
  // State to store the currently active user's username
  const [activeUser, setActiveUser] = useState("");

  useEffect(() => {
    // Get the currently signed-in user from localStorage
    const currentUser = localStorage.getItem("tsq_currentUser");
    setActiveUser(currentUser);

    // Get the current user's data
    const users = JSON.parse(localStorage.getItem("tsq_users")) || {};
    const user = users[currentUser];

    // If the user exists and has quiz attempts, reverse the order (latest first)
    if (user && user.attempts && user.attempts.length > 0) {
      setAttempts([...user.attempts].reverse());
    } else {
      // If no attempts, set to empty array
      setAttempts([]);
    }
  }, []);   // Empty dependency array ensures this runs only once

  return (
    <Container className="my-5">
      <h2 className="results-title mb-4 text-center">
        {activeUser ? `${activeUser}'s Previous Results` : "Previous Results"}
      </h2>

      {attempts.length === 0 ? (
        <p className="text-center">No previous tests yet.</p>
      ) : (
        <Row xs={1} md={2} lg={3} className="g-3">
          {attempts.map((attempt, index) => (
            <Col key={index}>
              <Card className="h-100 shadow-sm">
                <Card.Body className="d-flex flex-column justify-content-between">
                  <div>
                    <Card.Title>Date: {attempt.date}</Card.Title>
                    <Card.Text>
                      Score:{" "}
                      <strong
                        className={
                          attempt.score >= 8 ? "text-success" : "text-danger"
                        }
                      >
                        {attempt.score}/10
                      </strong>
                    </Card.Text>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      )}

      <div className="text-center mt-4">
        <Button variant="primary" onClick={() => setView(false)}>
          Return to Quiz
        </Button>
      </div>
    </Container>
  );
}
