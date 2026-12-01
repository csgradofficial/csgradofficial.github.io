const NAV_HTML = `
<nav class="navbar">
  <canvas class="matrix-rain nav-matrix" aria-hidden="true"></canvas>
  <div class="nav-container">
    <a href="index.html" class="nav-logo-left">
      <img src="logos/csgradlogo.jpeg" alt="CSGRAD Logo" />
      <svg class="santa-hat" viewBox="0 0 64 56" aria-hidden="true" focusable="false">
        <g transform="rotate(22 32 40)">
          <path d="M10 40 C 14 22, 26 8, 46 6 C 52 6, 56 10, 54 16 C 44 16, 46 28, 52 40 Z" fill="#c8102e"/>
          <path d="M26 16 C 34 10, 42 8, 48 8" stroke="#e8414f" stroke-width="3" fill="none" stroke-linecap="round" opacity="0.7"/>
          <rect x="6" y="37" width="50" height="11" rx="5.5" fill="#ffffff" stroke="#d9d9d9" stroke-width="1"/>
          <circle cx="55" cy="16" r="6" fill="#ffffff" stroke="#d9d9d9" stroke-width="1"/>
        </g>
      </svg>
    </a>
    <button class="nav-toggle" aria-label="Toggle navigation">&#9776;</button>
    <ul class="nav-links">
      <li><a href="index.html">Home</a></li>
      <li><a href="about.html">About</a></li>
      <li><a href="officers.html">Officers</a></li>
      <li><a href="events.html">Events</a></li>
      <li><a href="resources.html">Resources and FAQ</a></li>
    </ul>
    <a href="https://utsa.edu" class="nav-logo-right">
      <img src="logos/UT-sananotonio-logo.webp" alt="UT San Antonio Logo" />
    </a>
  </div>
</nav>`;

const FOOTER_HTML = `
<footer>
  <div class="footer-links">
    <div class="container">
      <span>Related Links:</span>
      <a href="https://caicc.utsa.edu/computer-science/" target="_blank" rel="noopener">CS Department at UT San Antonio</a>
      <a href="https://www.utsa.edu/" target="_blank" rel="noopener">UT San Antonio</a>
      <a href="https://github.com/csgradofficial" target="_blank" rel="noopener">GitHub</a>
    </div>
  </div>
  <div class="footer">
    <div class="footer-container">
      <p>&copy; 2025 CSGRAD UT San Antonio. All rights reserved.</p>
    </div>
  </div>
</footer>`;

document.addEventListener('DOMContentLoaded', () => {
  const navPlaceholder = document.getElementById('nav-placeholder');
  const footerPlaceholder = document.getElementById('footer-placeholder');
  if (navPlaceholder) navPlaceholder.innerHTML = NAV_HTML;
  if (footerPlaceholder) footerPlaceholder.innerHTML = FOOTER_HTML;

  // Highlight active nav link
  const links = document.querySelectorAll('.nav-links a');
  links.forEach(link => {
    if (link.href === window.location.href) link.classList.add('active');
  });

  // Mobile nav toggle
  document.addEventListener('click', e => {
    if (e.target.closest('.nav-toggle')) {
      document.querySelector('.nav-links')?.classList.toggle('open');
    }
  });
});
