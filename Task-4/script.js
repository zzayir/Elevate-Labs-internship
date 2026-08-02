// Hamburger Mobile Menu Toggle
const menuToggle = document.getElementById('menu-toggle');
const navMenu = document.getElementById('nav-menu');
const navLinks = document.querySelectorAll('.nav-links a');

if (menuToggle && navMenu) {
  menuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    
    // Animate hamburger bars into an X
    const bars = menuToggle.querySelectorAll('.bar');
    if (navMenu.classList.contains('active')) {
      bars[0].style.transform = 'rotate(45deg) translate(5px, 6px)';
      bars[1].style.opacity = '0';
      bars[2].style.transform = 'rotate(-45deg) translate(5px, -6px)';
    } else {
      bars[0].style.transform = 'none';
      bars[1].style.opacity = '1';
      bars[2].style.transform = 'none';
    }
  });

  // Close mobile menu when clicking a link
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      if (navMenu.classList.contains('active')) {
        navMenu.classList.remove('active');
        const bars = menuToggle.querySelectorAll('.bar');
        bars[0].style.transform = 'none';
        bars[1].style.opacity = '1';
        bars[2].style.transform = 'none';
      }
    });
  });
}

// Live Breakpoint Widget & Resize Inspector
const bpIcon = document.getElementById('bp-icon');
const bpName = document.getElementById('bp-name');
const bpWidth = document.getElementById('bp-width');

function updateBreakpointBadge() {
  const width = window.innerWidth;
  bpWidth.textContent = `${width}px`;

  if (width <= 480) {
    bpIcon.textContent = '📱';
    bpName.textContent = 'Mobile Small';
  } else if (width <= 768) {
    bpIcon.textContent = '📱';
    bpName.textContent = 'Mobile / Tablet Portrait';
  } else if (width <= 1024) {
    bpIcon.textContent = '💻';
    bpName.textContent = 'Tablet Landscape';
  } else {
    bpIcon.textContent = '🖥️';
    bpName.textContent = 'Desktop Large';
  }
}

window.addEventListener('resize', updateBreakpointBadge);
document.addEventListener('DOMContentLoaded', updateBreakpointBadge);
