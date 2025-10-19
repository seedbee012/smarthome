document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("passkeyForm");
    const msg = document.getElementById("msg");
  
    form.addEventListener("submit", (e) => {
      e.preventDefault();
  
      const current = document.getElementById("currentPass").value;
      const newPass = document.getElementById("newPass").value;
      const confirm = document.getElementById("confirmPass").value;
  
      const savedPass = localStorage.getItem("doorPasskey") || "1234";
  
      if (current !== savedPass) {
        msg.textContent = "❌ Current passkey is incorrect!";
        msg.style.color = "red";
        return;
      }
  
      if (newPass !== confirm) {
        msg.textContent = "❌ New passkeys do not match!";
        msg.style.color = "red";
        return;
      }
  
      // Save new passkey
      localStorage.setItem("doorPasskey", newPass);
      msg.textContent = "✅ Passkey successfully changed!";
      msg.style.color = "green";
  
      setTimeout(() => {
        window.location.href = "Door.html";
      }, 1500);
    });
  });
  