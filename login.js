document.addEventListener("DOMContentLoaded", () => {

  //  Default User 
  if (!localStorage.getItem("registeredUser")) {
    const defaultUser = {
      username: "kgl_admin",
      password: "groceries2026",
      role: "Manager"
    };
    localStorage.setItem("registeredUser", JSON.stringify(defaultUser));
  }

  //Toast Function
  function showToast(message, type) {
    const toastContainer = document.querySelector("#toast-container");
    const toast = document.createElement("div");

    toast.className = `toast ${type}`;
    toast.textContent = message;

    toastContainer.appendChild(toast);

    setTimeout(() => {
      toast.style.animation = "fadeOut 0.4s forwards";
      setTimeout(() => toast.remove(), 400);
    }, 3000);
  }

//   Login Logic
  document.querySelector("#loginBtn").addEventListener("click", () => {
    const username = document.querySelector("#username").value.trim();
    const password = document.querySelector("#password").value.trim();

    if (!username || !password) {
      showToast("Please enter both username and password.", "error");
      return;
    }

    const registeredUser = JSON.parse(localStorage.getItem("registeredUser"));

    if (username !== registeredUser.username) {
      showToast("Username does not exist.", "error");
      return;
    }

    if (password !== registeredUser.password) {
      showToast("Incorrect password. Please try again.", "error");
      return;
    }

    // Success 
    const session = {
      username: registeredUser.username,
      role: registeredUser.role
    };

    localStorage.setItem("currentSession", JSON.stringify(session));

    showToast("Login successful!", "success");

    setTimeout(() => {
      window.location.href = "dashboard.html";
    }, 1200);
  });

});
