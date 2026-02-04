document.addEventListener("DOMContentLoaded", () => {
  const session = JSON.parse(localStorage.getItem("currentSession"));

  if (!session) {
    window.location.href = "login.html";
    return;
  }
  // Display logged-in user
  document.querySelector("#loggedInUser").textContent =
    `Logged in as: ${session.username} (${session.role})`;

  // Logout
  document.querySelector("#logoutBtn").addEventListener("click", () => {
    localStorage.removeItem("currentSession");
    window.location.href = "login.html";
  });
});
