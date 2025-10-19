function toggleMenu() {
  const navLinks = document.querySelector('.nav-links');
  navLinks.classList.toggle('active');

  const hamburger = document.querySelector('.hamburger-menu');
  const spans = hamburger.querySelectorAll('span');

  if (navLinks.classList.contains('active')) {
    spans[0].style.transform = 'rotate(45deg) translate(5px, 6px)';
    spans[1].style.opacity = '0';
    spans[2].style.transform = 'rotate(-45deg) translate(5px, -6px)';
  } else {
    spans[0].style.transform = 'none';
    spans[1].style.opacity = '1';
    spans[2].style.transform = 'none';
  }
}

document.addEventListener('click', function(event) {
  const navLinks = document.querySelector('.nav-links');
  const hamburger = document.querySelector('.hamburger-menu');

  if (navLinks.classList.contains('active') &&
      !event.target.closest('.nav-links') &&
      !event.target.closest('.hamburger-menu')) {
    toggleMenu();
  }
});

window.addEventListener('resize', function() {
  if (window.innerWidth > 768) {
    const navLinks = document.querySelector('.nav-links');
    if (navLinks.classList.contains('active')) {
      navLinks.classList.remove('active');

      const spans = document.querySelectorAll('.hamburger-menu span');
      spans[0].style.transform = 'none';
      spans[1].style.opacity = '1';
      spans[2].style.transform = 'none';
    }
  }
});

document.addEventListener("DOMContentLoaded", () => {
  const loggedInUser = localStorage.getItem("loggedInUser");
  const authSection = document.querySelector(".auth");
  const profileContainer = document.getElementById("profileContainer");

  if (loggedInUser) {
    // Hide signup/login buttons
    if (authSection) authSection.style.display = "none";

    // Show profile icon with dropdown
    if (profileContainer) {
      profileContainer.innerHTML = `
        <img 
          src="https://cdn-icons-png.flaticon.com/512/847/847969.png" 
          alt="Profile" 
          class="profile-icon" 
          id="profileIcon"
          title="${loggedInUser}"
        />
        <div class="profile-dropdown" id="profileDropdown">
          <button id="logoutBtn">Logout</button>
        </div>
      `;

      const profileIcon = document.getElementById("profileIcon");
      const profileDropdown = document.getElementById("profileDropdown");
      const logoutBtn = document.getElementById("logoutBtn");

      // Toggle dropdown
      profileIcon.addEventListener("click", () => {
        const isVisible = profileDropdown.style.display === "block";
        profileDropdown.style.display = isVisible ? "none" : "block";
      });

      // Logout
      logoutBtn.addEventListener("click", () => {
        localStorage.removeItem("loggedInUser");
        window.location.href = "Home.html";
      });

      // Close dropdown when clicking outside
      window.addEventListener("click", (e) => {
        if (!profileContainer.contains(e.target)) {
          profileDropdown.style.display = "none";
        }
      });
    }
  } else {
    // Show signup/login buttons if not logged in
    if (authSection) authSection.style.display = "block";
    if (profileContainer) profileContainer.innerHTML = "";
  }
});
