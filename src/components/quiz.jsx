import { useState, useEffect } from "react";
import { Container, Card, Button, Row, Col, Alert } from "react-bootstrap";
import questions from "../data/questions.js";

// Quiz component for taking a traffic signs quiz
function Quiz() {
    
  // State to track the current question index
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  // State to store user's selected answers, keyed by question ID
  const [userAnswers, setUserAnswers] = useState({});
  // State to track remaining time in seconds (3 minutes)
  const [timeLeft, setTimeLeft] = useState(180);
  // State to lock the quiz after submission
  const [isLocked, setIsLocked] = useState(false);
  // State to store final score after submission
  const [score, setScore] = useState(null);
  // Current question object
  const currentSign = questions[currentQuestionIndex];

  // Timer effect: decreases timeLeft every second, stops if quiz is locked or time runs out
  useEffect(() => {
    if (isLocked) return;
    if (timeLeft <= 0) {
      handleSubmit();
      return;
    }
    const timer = setInterval(() => setTimeLeft((t) => t - 1), 1000);
    return () => clearInterval(timer);
  }, [timeLeft, isLocked]);

  // Handle user selecting an option
  const handleOptionSelect = (option) => {
    setUserAnswers({ ...userAnswers, [currentSign.id]: option });
  };
  // Go to next question
  const handleNext = () => {
    if (currentQuestionIndex < questions.length - 1)
      setCurrentQuestionIndex((prev) => prev + 1);
  };
  // Go to previous question
  const handlePrevious = () => {
    if (currentQuestionIndex > 0)
      setCurrentQuestionIndex((prev) => prev - 1);
  };
  // Handle quiz submission
  const handleSubmit = () => {
    setIsLocked(true);
    let total = 0;
    // Calculate total score
    questions.forEach((sign) => {
      if (userAnswers[sign.id] === sign.answer) total++;
    });
    setScore(total);

    // Save the attempt to localStorage for the current user
    const currentUser = localStorage.getItem("tsq_currentUser");
    if (currentUser) {
      const users = JSON.parse(localStorage.getItem("tsq_users")) || {};
      if (!users[currentUser].attempts) users[currentUser].attempts = [];
      users[currentUser].attempts.push({
        date: new Date().toLocaleString(),
        score: total,
      });
      localStorage.setItem("tsq_users", JSON.stringify(users));
    }
  };

  return (
    <Container>
      <Card>
        <Card.Body>
          <div className="d-flex justify-content-between">
            <Card.Title>
              Question {currentQuestionIndex + 1} of {questions.length}
            </Card.Title>
            <div>
              Time Left:{" "}
              <strong>
                {Math.floor(timeLeft / 60)}:
                {(timeLeft % 60).toString().padStart(2, "0")}
              </strong>
            </div>
          </div>

          <p className="mt-2 fs-5">What does this traffic sign mean?</p>

          <Card.Img
            variant="top"
            src={currentSign.image}
            className="quiz-image mb-3"
          />

          <Row className="mt-3">
            {currentSign.options.map((option, i) => (
              <Col xs={12} md={6} key={i} className="mb-2">
                <Button
                  className="w-100"
                  variant={
                    userAnswers[currentSign.id] === option
                      ? "success"
                      : "outline-primary"
                  }
                  onClick={() => handleOptionSelect(option)}
                  disabled={isLocked}
                >
                  {option}
                </Button>
              </Col>
            ))}
          </Row>

          <div className="d-flex justify-content-between mt-4">
            <Button
              onClick={handlePrevious}
              disabled={currentQuestionIndex === 0 || isLocked}
            >
              Previous
            </Button>
            <Button
              onClick={handleNext}
              disabled={currentQuestionIndex === questions.length - 1 || isLocked}
            >
              Next
            </Button>
            <Button onClick={handleSubmit} disabled={isLocked}>
              Submit
            </Button>
          </div>

          {score !== null && (
            <Alert
              variant={score >= 8 ? "success" : "danger"}
              className="mt-3 text-center"
            >
              You scored {score} out of {questions.length} —{" "}
              {score >= 8 ? "Pass ✅" : "Fail ❌"}
            </Alert>
          )}
        </Card.Body>
      </Card>
    </Container>
  );
}

export default Quiz;
