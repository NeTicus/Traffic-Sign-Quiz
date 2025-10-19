import { Button } from "react-bootstrap";
import { signOut } from "../utils/auth";

function Header({ onSignOut, onViewResults, showButtons = false }) {
  // Function to handle sign-out button click
  const handleSignOut = () => {
    signOut();       // Remove user from session
    onSignOut();     
  };

  return (
    // Main header container with Bootstrap classes for layout
    <header className="app-header d-flex justify-content-between align-items-center mb-4 px-3">
      <h1 className="m-0">Traffic Sign Quiz</h1>
      {showButtons && (
        <div>
          <Button variant="info" className="me-2" onClick={onViewResults}>
            View Previous Results
          </Button>
          <Button variant="danger" onClick={handleSignOut}>
            Sign Out
          </Button>
        </div>
      )}
    </header>
  );
}

export default Header;
