const sections = [...document.querySelectorAll("main section[id]")];
const navLinks = [...document.querySelectorAll(".nav-link")];
const revealItems = [...document.querySelectorAll(".reveal")];
const typingText = document.getElementById("typingText");
const menuToggle = document.getElementById("menuToggle");
const siteNav = document.getElementById("siteNav");
const portraitShell = document.getElementById("portraitShell");
const cursorLight = document.querySelector(".cursor-light");

const words = ["Developer", "Designer", "Freelancer", "Problem Solver"];
let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function runTyping() {
  const currentWord = words[wordIndex];
  typingText.textContent = currentWord.slice(0, charIndex);

  if (!deleting && charIndex < currentWord.length) {
    charIndex += 1;
    setTimeout(runTyping, 95);
    return;
  }

  if (!deleting && charIndex === currentWord.length) {
    deleting = true;
    setTimeout(runTyping, 1100);
    return;
  }

  if (deleting && charIndex > 0) {
    charIndex -= 1;
    setTimeout(runTyping, 55);
    return;
  }

  deleting = false;
  wordIndex = (wordIndex + 1) % words.length;
  setTimeout(runTyping, 180);
}

const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.2 }
);

revealItems.forEach((item) => revealObserver.observe(item));

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) {
        return;
      }

      navLinks.forEach((link) => {
        link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
      });
    });
  },
  { threshold: 0.55 }
);

sections.forEach((section) => sectionObserver.observe(section));

menuToggle?.addEventListener("click", () => {
  const open = siteNav.classList.toggle("open");
  menuToggle.classList.toggle("active", open);
  menuToggle.setAttribute("aria-expanded", String(open));
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    siteNav.classList.remove("open");
    menuToggle?.classList.remove("active");
    menuToggle?.setAttribute("aria-expanded", "false");
  });
});

window.addEventListener("mousemove", (event) => {
  const { clientX, clientY } = event;

  if (cursorLight) {
    cursorLight.style.left = `${clientX}px`;
    cursorLight.style.top = `${clientY}px`;
  }

  if (!portraitShell || window.innerWidth < 900) {
    return;
  }

  const rect = portraitShell.getBoundingClientRect();
  const x = clientX - rect.left;
  const y = clientY - rect.top;
  const rotateY = ((x / rect.width) - 0.5) * 12;
  const rotateX = (0.5 - (y / rect.height)) * 12;

  portraitShell.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
});

window.addEventListener("mouseleave", () => {
  if (portraitShell) {
    portraitShell.style.transform = "";
  }
});

runTyping();
