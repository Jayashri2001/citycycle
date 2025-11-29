document.addEventListener('DOMContentLoaded', () => {
  // Mobile nav toggle
  const menuToggle = document.getElementById('menuToggle');
  const navMenu = document.getElementById('navMenu');
  menuToggle.addEventListener('click', () => {
    const isVisible = window.getComputedStyle(navMenu).display !== 'none';
    navMenu.style.display = isVisible ? 'none' : 'flex';
  });

  // Close menu on link click (mobile)
  document.querySelectorAll('#navMenu a').forEach(a => a.addEventListener('click', () => {
    if (window.innerWidth <= 820) navMenu.style.display = 'none';
  }));

  // Year auto-update
  const yearSpan = document.getElementById('year');
  if (yearSpan) yearSpan.textContent = new Date().getFullYear();

  // Smooth scroll
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
    });
  });

  // Intersection reveal
  const faders = document.querySelectorAll('.fade');
  const io = new IntersectionObserver(entries => { entries.forEach(entry => { if (entry.isIntersecting) entry.target.classList.add('visible'); }); }, { threshold: 0.15 });
  faders.forEach(f => io.observe(f));

  // Animated counter
  function animateCount(el, start, end, duration){
    let startTime = null;
    function step(timestamp){
      if(!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime)/duration, 1);
      el.textContent = Math.floor(progress*(end-start)+start).toLocaleString();
      if(progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  const co2El = document.getElementById('co2-animated');
  if (co2El) animateCount(co2El, 0, 2500, 1600);

  // Swiper init if available
  if (typeof Swiper !== 'undefined') {
    new Swiper('.mySwiper', {
      slidesPerView: 1.1,
      spaceBetween: 16,
      loop: true,
      centeredSlides: true,
      autoplay: { delay: 2200, disableOnInteraction: false },
      pagination: { el: '.swiper-pagination', clickable: true },
      breakpoints: { 720: { slidesPerView: 2.2 }, 1024: { slidesPerView: 3 } }
    });
  }
});
var appSwiper = new Swiper(".appSwiper", {
    slidesPerView: 1.1,
    spaceBetween: 10,
    centeredSlides: true,
    loop: true,

    pagination: {
        el: ".swiper-pagination",
        clickable: true,
    },

    breakpoints: {
        768: {
            slidesPerView: 2.6,
            centeredSlides: true,
            spaceBetween: 20,
        },
        1024: {
            slidesPerView: 3,
            centeredSlides: false,
        }
    }
});
