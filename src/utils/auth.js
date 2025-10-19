
// Get all users stored in localStorage
export function getUsers() {
  return JSON.parse(localStorage.getItem("tsq_users") || "{}");
}
// Save the users object back to localStorage
export function saveUsers(users) {
  localStorage.setItem("tsq_users", JSON.stringify(users));
}
// Register a new user
export function signUp(username, password) {
  const users = getUsers();
  if (users[username]) {
    // Check if username already exists
    throw new Error("Username already exists");
  }
  // Add new user with password and empty attempts array
  users[username] = { password, attempts: [] };
  saveUsers(users); // Save updated users to localStorage
  localStorage.setItem("tsq_currentUser", username);    // Set the newly created user as the current active user
}
// Authenticate an existing user
export function signIn(username, password) {
  const users = getUsers();
  if (!users[username]) throw new Error("User not found");
  if (users[username].password !== password)
    throw new Error("Incorrect password");
  // Set the signed-in user as the current active user
  localStorage.setItem("tsq_currentUser", username);
}

// Sign out the current user
export function signOut() {
  localStorage.removeItem("tsq_currentUser");
}
// Get the currently signed-in user
export function getCurrentUser() {
  return localStorage.getItem("tsq_currentUser");
}
