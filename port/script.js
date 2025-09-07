const menuToggle = document.getElementById('menu-toggle');
const navLinks = document.getElementById('nav-links');
const profilePic = document.getElementById('profile-pic');
const typedName = document.getElementById('typed-name');

let isDark = false;
let isOriginalPic = true;

// Menu toggle for mobile
menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('show');
});

// Profile picture click: toggle image + dark mode
profilePic.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');
  isDark = !isDark;

  profilePic.src = isOriginalPic ? 'profile2.jpg' : 'image.png';
  isOriginalPic = !isOriginalPic;
});

// Typing animation
const nameText = "Jameson Nick Samson";
let index = 0;

function typeName() {
  if (index < nameText.length) {
    typedName.textContent += nameText.charAt(index);
    index++;
    setTimeout(typeName, 150);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  typeName();
});

// Smooth scroll to sections
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    document.querySelector(this.getAttribute('href')).scrollIntoView({
      behavior: 'smooth'
    });
  });
});
// Scroll-based reveal animations
const sections = document.querySelectorAll("section");

const observer = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  {
    threshold: 0.1,
  }
);

sections.forEach(section => {
  observer.observe(section);
});
