/* ================= TOGGLE BUTTON ================== */
const navMenu = document.getElementById('nav-menu');
const navLinks = document.querySelectorAll('.nav-link'); // Renamed to plural for clarity
const hamburger = document.getElementById('hamburger');
const hamburgerIcon = hamburger.querySelector('i'); // Target the <i> for icon classes

hamburger.addEventListener('click', () => {
  navMenu.classList.toggle('left-[0]');

  // Toggle icons: Assumes fa-solid is always present on <i>
  if (hamburgerIcon.classList.contains('fa-bars')) {
    hamburgerIcon.classList.remove('fa-bars');
    hamburgerIcon.classList.add('fa-xmark', 'fa-lg'); // Switch to X (fa-lg for large size; remove if not needed)
  } else {
    hamburgerIcon.classList.remove('fa-xmark', 'fa-lg');
    hamburgerIcon.classList.add('fa-bars'); // Switch back to bars
  }
});

// Close menu when a nav link is clicked (for mobile usability)
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('left-[0]');
    hamburgerIcon.classList.remove('fa-xmark', 'fa-lg');
    hamburgerIcon.classList.add('fa-bars');
  });
});

/* ================= SHOW SCROLL UP ================== */
const scrollUp = () => {
  const scrollUpBtn = document.getElementById('scroll-up')

  if(this.scrollv >= 250 ){
    scrollUpBtn.classList.remove(".bottom-1/2")
    scrollUpBtn.classList.add("bottom-4")
  } else{
    scrollUpBtn.classList.add(".bottom-1/2")
    scrollUpBtn.classList.remove("bottom-4")
  }
}

window.addEventListener("scroll", scrollUp)

/* ================= CHANGE BACKGROUND HEADER ================== */
const scrollHeader = () => {
  const header = document.getElementById('navbar'); // Fixed ID to match HTML ('navbar' instead of 'nav-bar')

  if (window.scrollY >= 50) { // Fixed: Use window.scrollY instead of invalid 'this.scrollv'
    header.classList.add('border-b', 'border-yellow-500');
  } else {
    header.classList.remove('border-b', 'border-yellow-500');
  }
};

// 

// Optional: Throttle for performance (scroll 

window.addEventListener('scroll', throttle(scrollHeader, 100)); // Throttle to 100ms

/* ================= SWIPER ================== */
const swiper = new Swiper('.swiper', {
  // Optional parameters
  speed: 400,
  spaceBetween: 30,
  autoplay: {
    delay: 3000,
    disableOnInteraction: false
  },
  // If we need pagination
  pagination: {
    el: '.swiper-pagination',
    clickable: true
  },
  grabCursor: true,
  breakpoints: {
    640: {
      slidesPerView: 1
    },
    768: {
      slidesPerView: 2
    },
    1024: {
      slidesPerView: 3
    },
  }
});

/* ================= SCROLL SECTIONS ACTIVE LINK ================== */
const activeLink = () => {
  const sections = document.querySelectorAll('.section');
  const navLinks = document.querySelectorAll('.nav-link');

  let current = 'home'; // Default to home

  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    if (window.scrollY >= sectionTop - 60) { // Fixed: Use window.scrollY
      current = section.getAttribute('id');
    }
  });

  navLinks.forEach(item => {
    item.classList.remove('active');

    if (item.href.includes(current)) { // Or better: if (item.hash === '#' + current)
      item.classList.add('active'); // Fixed: Add instead of remove
    }
  });
};

// Optional: Throttle the scroll event for better performance
const throttle = (func, delay) => {
  let lastCall = 0;
  return (...args) => {
    const now = new Date().getTime();
    if (now - lastCall >= delay) {
      lastCall = now;
      func(...args);
    }
  };
};

window.addEventListener('scroll', throttle(activeLink, 100)); // Throttle to 100ms

/* ================= SCROLL REVEAL ANIMATION ================== */
const sr = ScrollReveal({
  origin: "top",
  distance: "60px",
  duration: 2500,
  delay: 300,
  reset: true
})

sr.reveal('.home__data, .about__top, .popular__top, .review__top, .review__swiper, .footer__icon, .footer__content, .copy__right');
sr.reveal('.home__image', {delay: 500, scale: 0.5});

sr.reveal('.service__card,.popular__card',{interval: 100})

sr.reveal('.about__leaf',{interval: 1000, origin: "right"})
sr.reveal('.about__item__1-content, .about__item__2-img',{origin: "right"})
sr.reveal('.about__item__2-content, .about__item__1-img',{origin: "left"})

sr.reveal('.review__leaf, .footer__floral',{delay: 1000, origin:"left"})