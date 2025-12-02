// =============================
// Подключение основного стиля
// =============================
function loadMainStylesheet() {
  const link = document.createElement("link");
  link.rel = "stylesheet";
  link.href = "styles.css";
  document.head.appendChild(link);
}


// =============================
// HEADER Component
// =============================
function injectHeader() {
  const headerHTML = `
    <header class="site-header">
      <div class="container header-inner">
      <a class="logo" href="/index.html">
      af.code</span>
    </a>
    

        <button class="nav-toggle" aria-expanded="false" aria-controls="main-nav" aria-label="Open menu">
          <span class="hamburger"></span>
        </button>

        <nav id="main-nav" class="nav" aria-label="Main navigation">
          <a href="/index.html#projects">Projects</a>
          <a href="/pages/Cheatsheet.html">Cheat sheet</a>
          <a href="/pages/Resume.html">Resume</a>
          <a href="/pages/hobbies.html">My hobbies</a>
          <a href="#contact">Contact</a>
        </nav>
      </div>
    </header>
  `;

  document.querySelector("header").innerHTML = headerHTML;
  initMobileNav();
}


// =============================
// FOOTER Component
// =============================
function injectFooter() {
  const footerHTML = `
  <footer class="footer" id="contact">
  <div class="container footer-grid">

    
    <div class="footer-info">
      <h2>LET'S CONNECT</h2>
      <p>I collaborate with ambitious brands and people worldwide. 
         Get in touch to find out more.</p>

      <ul class="contact-list">
        <li><strong>Email:</strong> 
          <a href="mailto:ag.filippova1@gmail.com">ag.filippova1@gmail.com</a>
        </li>

        <li><strong>Phone:</strong> 
          <a href="tel:+14379679060">+1 437 967 9060</a>
        </li>
      </ul>
    </div>

    
    <form class="contact-form" id="contactForm" action="#" method="post" novalidate>
      <label>
        <span>Name</span>
        <input type="text" name="name" required>
      </label>

      <label>
        <span>Email</span>
        <input type="email" name="email" required>
      </label>

      <label>
        <span>Message</span>
        <textarea name="message" rows="5" required></textarea>
      </label>

      <button class="btn" type="submit">Send</button>
    </form>

  </div>

  <div class="container footer-note">
    © Anastasiia Filippova — UX/UI Design & Software Development
  </div>
</footer>

  `;

  document.querySelector("footer").innerHTML = footerHTML;
}


// =============================
// Mobile Navigation
// =============================
function initMobileNav() {
  const navToggle = document.querySelector(".nav-toggle");
  const nav = document.getElementById("main-nav");

  if (!navToggle || !nav) return;

  navToggle.addEventListener("click", () => {
    const expanded = navToggle.getAttribute("aria-expanded") === "true" || false;
    navToggle.setAttribute("aria-expanded", !expanded);
    nav.classList.toggle("show");
  });
}


// =============================
// INIT Components
// =============================
document.addEventListener("DOMContentLoaded", () => {
  loadMainStylesheet();
  injectHeader();
  injectFooter();
});
