let signupBtn = document.getElementById("signupBtn");
let loginBtn = document.getElementById("loginBtn");
let nameField = document.getElementById("nameField");
let title = document.getElementById("title");
let message = document.getElementById("message");

let nameInput = document.getElementById("name");
let emailInput = document.getElementById("email");
let passwordInput = document.getElementById("password");

let mode = "signup"; // current mode: "signup" or "login"

// Switch to login mode
loginBtn.onclick = function () {
  nameField.style.display = "none";
  title.innerHTML = "Login";
  signupBtn.classList.add("disable");
  loginBtn.classList.remove("disable");
  mode = "login";
  message.innerHTML = "";
};

// Switch to signup mode
signupBtn.onclick = function () {
  nameField.style.display = "block";
  title.innerHTML = "Sign Up";
  loginBtn.classList.add("disable");
  signupBtn.classList.remove("disable");
  mode = "signup";
  message.innerHTML = "";
};

// Prevent page reload on form submit
document.getElementById("form").onsubmit = (e) => e.preventDefault();

signupBtn.addEventListener("click", handleAction);
loginBtn.addEventListener("click", handleAction);

function handleAction() {
  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  const password = passwordInput.value.trim();

  if (!email || !password || (mode === "signup" && !name)) {
    showMessage("Please fill all fields.", "red");
    return;
  }

  if (mode === "signup") {
    if (localStorage.getItem(email)) {
      showMessage("Email already registered. Try logging in.", "orange");
      return;
    }
    const user = { name, email, password };
    localStorage.setItem(email, JSON.stringify(user));
    showMessage("Signup successful! Redirecting to login...", "green");
    clearFields();

    // redirect to login page (or reload current)
    setTimeout(() => {
      window.location.href = "Log.html"; // change to your login page if different
    }, 1500);

  } else if (mode === "login") {
    const storedUser = JSON.parse(localStorage.getItem(email));
    if (!storedUser) {
      showMessage("No account found with this email.", "red");
      return;
    }
    if (storedUser.password !== password) {
      showMessage("Incorrect password.", "red");
      return;
    }

    showMessage(`Welcome back, ${storedUser.name}! 🎉 Redirecting...`, "green");
    clearFields();

    localStorage.setItem("loggedInUser", storedUser.email);

    setTimeout(() => {
      window.location.href = "Home.html"; // change this to your homepage
    }, 1500);
  }
}

function showMessage(text, color) {
  message.innerHTML = text;
  message.style.color = color;
}

function clearFields() {
  nameInput.value = "";
  emailInput.value = "";
  passwordInput.value = "";
}
