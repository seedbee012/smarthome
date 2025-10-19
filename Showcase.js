document.addEventListener("DOMContentLoaded", () => {
    const loggedInUser = localStorage.getItem("loggedInUser");
    if (!loggedInUser) {
      alert("Please sign up or log in first!");
      window.location.href = "Sign.html";
    }
  });
  