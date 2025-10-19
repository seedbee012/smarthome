const form = document.getElementById("loginForm");
const message = document.getElementById("message");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();

  if (!email || !password) {
    showMessage("Please fill in all fields.", "red");
    return;
  }

  const storedUser = JSON.parse(localStorage.getItem(email));

  if (!storedUser) {
    showMessage("No account found with this email.", "red");
    return;
  }

  if (storedUser.password !== password) {
    showMessage("Incorrect password.", "red");
    return;
  }

  showMessage(`Welcome back, ${storedUser.name}! Redirecting...`, "green");
  localStorage.setItem("loggedInUser", storedUser.email);

  setTimeout(() => {
    window.location.href = "Home.html";
  }, 1500);
});

function showMessage(text, color) {
  message.textContent = text;
  message.style.color = color;
}
