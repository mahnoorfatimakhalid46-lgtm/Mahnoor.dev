const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
const navItems = document.querySelectorAll('.nav-item');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  navLinks.classList.toggle('active');
});

navItems.forEach((item) => {
  item.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navLinks.classList.remove('active');
  });
});

const phrases = [
  'Front-End Web Developer',
  'AI Workflow Automation Builder',
  'BSCS Student at UCP'
];

let phraseIndex = 0;
let charIndex = 0;
let deleting = false;
const typingEl = document.querySelector('.typing-text');

function runTyping() {
  const current = phrases[phraseIndex];
  typingEl.textContent = deleting
    ? current.slice(0, charIndex--)
    : current.slice(0, charIndex++);

  let delay = deleting ? 45 : 95;

  if (!deleting && charIndex > current.length) {
    deleting = true;
    charIndex = current.length - 1;
    delay = 1600;
  } else if (deleting && charIndex < 0) {
    deleting = false;
    charIndex = 0;
    phraseIndex = (phraseIndex + 1) % phrases.length;
    delay = 350;
  }

  setTimeout(runTyping, delay);
}

document.addEventListener('DOMContentLoaded', runTyping);
