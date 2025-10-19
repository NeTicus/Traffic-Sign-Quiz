import { useState, useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";

// Importing component modules
import Header from "./components/header.jsx";
import Quiz from "./components/quiz.jsx";
import Footer from "./components/footer.jsx";
import SignUp from "./components/signup";
import SignIn from "./components/signin";
import PrevResults from "./components/prevresults";
import { getCurrentUser, signOut } from "./utils/auth";

export default function App() {
  // State for controlling which page/component to display
  const [page, setPage] = useState("signup");
  // State to track if a user is signed in
  const [isSignedIn, setIsSignedIn] = useState(false);
  // State to determine whether to show previous results
  const [showResults, setShowResults] = useState(false);
  // State to store the currently active user's username or ID
  const [activeUser, setActiveUser] = useState("");

  // useEffect runs once on component mount to check if a user is already signed in
  useEffect(() => {
    const user = getCurrentUser();
    if (user) {
      setIsSignedIn(true);
      setActiveUser(user);
    }
  }, []);

  // Function to handle user sign-out
  const handleSignOut = () => {
    signOut();
    setIsSignedIn(false);
    setPage("signin");
    setShowResults(false);
    setActiveUser("");
  };

  // Function to display previous quiz results
  const handleViewResults = () => {
    setShowResults(true);
  };

  return (
    <>
      <Header
        onSignOut={handleSignOut}
        onViewResults={handleViewResults}
        showButtons={isSignedIn}  // Only show buttons if signed in
      />

      <main className="app-content">
        {!isSignedIn ? (
          // If user is not signed in, show SignUp or SignIn component
          page === "signup" ? (
            <SignUp
            // Switch to sign-in page 
              onSignedIn={(user) => {
                setIsSignedIn(true);
                setActiveUser(user);
              }}
              goToSignIn={() => setPage("signin")}
            />
          ) : (
            <SignIn
            // Switch to sign-up page
              onSignedIn={(user) => {
                setIsSignedIn(true);
                setActiveUser(user);
              }}
              goToSignUp={() => setPage("signup")}
            />
          )
        ) : showResults ? (
          // If signed in, display previous results
          <PrevResults
            activeUser={activeUser}
            setView={() => setShowResults(false)}
          />
        ) : (
          <Quiz/>
        )}
      </main>

      <Footer/>
    </>
  );
}
