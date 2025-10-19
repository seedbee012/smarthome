const door = document.querySelector('.door');
const input = document.getElementById('passInput');
const unlockBtn = document.getElementById('unlockBtn');
const closeBtn = document.getElementById('closeBtn');
const message = document.getElementById('message');
const title = document.getElementById('title');
const panel = document.getElementById('passPanel');
const changePassBtn = document.getElementById('changePassBtn');

// Load saved passkey from localStorage or default to "1234"
let CORRECT_KEY = localStorage.getItem("doorPasskey") || "1234";

// Animated entrance for panel
window.addEventListener('load', () => {
  setTimeout(() => {
    panel.classList.add('active');
  }, 600);
});

unlockBtn.addEventListener('click', () => {
  const key = input.value.trim();
  if (key === CORRECT_KEY) {
    door.classList.add('open');
    title.textContent = 'Access Granted';
    message.textContent = 'Door is Opening...';
  } else {
    door.classList.remove('open');
    door.classList.add('shake');
    message.textContent = '❌ Invalid Passkey';
    setTimeout(() => door.classList.remove('shake'), 400);
  }
  input.value = '';
});

closeBtn.addEventListener('click', () => {
  door.classList.remove('open');
  message.textContent = 'Door Closed';
  title.textContent = 'Smart Door Access';
});

// Go to passkey change page
changePassBtn.addEventListener('click', () => {
  window.location.href = "Passkey.html";
});
