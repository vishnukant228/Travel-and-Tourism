// ===================================================
//   WanderLust Travels — script.js
//   Author: Sarangi Technologies Internship Project
// ===================================================

// ---- NAVBAR SCROLL EFFECT ----
const navbar = document.getElementById('navbar');
const backToTop = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    navbar.classList.add('scrolled');
    backToTop.classList.add('visible');
  } else {
    navbar.classList.remove('scrolled');
    backToTop.classList.remove('visible');
  }
});

backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ---- HAMBURGER MENU ----
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('open');
  const spans = hamburger.querySelectorAll('span');
  if (navLinks.classList.contains('open')) {
    spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
    spans[1].style.opacity = '0';
    spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
  } else {
    spans[0].style.transform = '';
    spans[1].style.opacity = '';
    spans[2].style.transform = '';
  }
});

// Close nav when a link is clicked (mobile)
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    const spans = hamburger.querySelectorAll('span');
    spans[0].style.transform = '';
    spans[1].style.opacity = '';
    spans[2].style.transform = '';
  });
});

// ---- HERO SLIDER ----
const slides = document.querySelectorAll('.hero-slide');
const dots = document.querySelectorAll('.dot');
let currentSlide = 0;
let slideInterval;

function goToSlide(index) {
  slides[currentSlide].classList.remove('active');
  dots[currentSlide].classList.remove('active');
  currentSlide = (index + slides.length) % slides.length;
  slides[currentSlide].classList.add('active');
  dots[currentSlide].classList.add('active');
}

function nextSlide() { goToSlide(currentSlide + 1); }
function prevSlide() { goToSlide(currentSlide - 1); }

function startAutoSlide() {
  slideInterval = setInterval(nextSlide, 5000);
}
function resetAutoSlide() {
  clearInterval(slideInterval);
  startAutoSlide();
}

document.getElementById('sliderNext').addEventListener('click', () => { nextSlide(); resetAutoSlide(); });
document.getElementById('sliderPrev').addEventListener('click', () => { prevSlide(); resetAutoSlide(); });

dots.forEach((dot, i) => {
  dot.addEventListener('click', () => { goToSlide(i); resetAutoSlide(); });
});

startAutoSlide();

// ---- STATS COUNTER ANIMATION ----
function animateCounter(el) {
  const target = parseInt(el.getAttribute('data-target'));
  const duration = 2000;
  const step = target / (duration / 16);
  let current = 0;

  const timer = setInterval(() => {
    current += step;
    if (current >= target) {
      current = target;
      clearInterval(timer);
    }
    el.textContent = Math.floor(current).toLocaleString();
  }, 16);
}

const statsSection = document.querySelector('.stats-section');
let statsAnimated = false;

const statsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !statsAnimated) {
      statsAnimated = true;
      document.querySelectorAll('.stat-num').forEach(el => animateCounter(el));
    }
  });
}, { threshold: 0.4 });

if (statsSection) statsObserver.observe(statsSection);

// ---- DESTINATION FILTER ----
const filterBtns = document.querySelectorAll('.filter-btn');
const destCards = document.querySelectorAll('.dest-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.getAttribute('data-filter');
    destCards.forEach(card => {
      const category = card.getAttribute('data-category');
      if (filter === 'all' || category === filter) {
        card.classList.remove('hidden');
        card.style.animation = 'fadeInUp 0.4s ease forwards';
      } else {
        card.classList.add('hidden');
      }
    });
  });
});

// ---- SEARCH TAB FILTER ----
const tabBtns = document.querySelectorAll('.tab-btn');
let activeTab = 'all';

tabBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    tabBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    activeTab = btn.getAttribute('data-tab');
  });
});

// ---- DESTINATION DATA FOR SEARCH ----
const destinations = [
  // India – Mountain
  { name: 'Kashmir', region: 'North India', category: 'india', type: 'mountain', price: '₹22,999', days: '6 Days', rating: '4.9', img: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&q=80' },
  { name: 'Leh Ladakh', region: 'North India', category: 'india', type: 'mountain', price: '₹45,500', days: '7 Days', rating: '4.8', img: 'https://images.unsplash.com/photo-1449156721530-4880cf3e9a5d?w=400&q=80' },
  { name: 'Shimla Manali', region: 'Himachal Pradesh', category: 'india', type: 'mountain', price: '₹24,999', days: '5 Days', rating: '4.7', img: 'https://images.unsplash.com/photo-1585409677983-0f6c41ca9c3b?w=400&q=80' },
  { name: 'Darjeeling Gangtok', region: 'East India', category: 'india', type: 'mountain', price: '₹28,999', days: '6 Days', rating: '4.7', img: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80' },
  { name: 'Uttarakhand', region: 'North India', category: 'india', type: 'mountain', price: '₹22,500', days: '5 Days', rating: '4.6', img: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=400&q=80' },
  { name: 'Meghalaya', region: 'East India', category: 'india', type: 'mountain', price: '₹22,999', days: '5 Days', rating: '4.7', img: 'https://images.unsplash.com/photo-1609189822705-5db05b2cc0e7?w=400&q=80' },
  { name: 'Sikkim', region: 'East India', category: 'india', type: 'mountain', price: '₹18,999', days: '5 Days', rating: '4.6', img: 'https://images.unsplash.com/photo-1557800636-894a64c1696f?w=400&q=80' },
  // India – Beach
  { name: 'Kerala', region: 'South India', category: 'india', type: 'beach', price: '₹26,999', days: '6 Days', rating: '4.9', img: 'https://images.unsplash.com/photo-1614082242765-7c98ca0f3df3?w=400&q=80' },
  { name: 'Goa', region: 'West India', category: 'india', type: 'beach', price: '₹29,999', days: '5 Days', rating: '4.6', img: 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=400&q=80' },
  { name: 'Andaman Islands', region: 'South India', category: 'india', type: 'beach', price: '₹32,999', days: '6 Days', rating: '4.8', img: 'https://images.unsplash.com/photo-1547439571-1a2e5d2b4a57?w=400&q=80' },
  // India – Heritage
  { name: 'Rajasthan', region: 'North India', category: 'india', type: 'heritage', price: '₹7,800', days: '4 Days', rating: '4.8', img: 'https://images.unsplash.com/photo-1599661046827-dacff0c0f09a?w=400&q=80' },
  { name: 'Madhya Pradesh', region: 'Central India', category: 'india', type: 'heritage', price: '₹9,999', days: '4 Days', rating: '4.5', img: 'https://images.unsplash.com/photo-1585506942812-e72b29cef752?w=400&q=80' },
  { name: 'Gujarat', region: 'West India', category: 'india', type: 'heritage', price: '₹12,999', days: '4 Days', rating: '4.5', img: 'https://images.unsplash.com/photo-1561361058-c24cecae35ca?w=400&q=80' },
  // Spiritual
  { name: 'Kedarnath', region: 'Uttarakhand', category: 'spiritual', type: 'spiritual', price: '₹25,999', days: '5 Days', rating: '4.9', img: 'https://images.unsplash.com/photo-1609189822705-5db05b2cc0e7?w=400&q=80' },
  { name: 'Char Dham', region: 'Uttarakhand', category: 'spiritual', type: 'spiritual', price: '₹54,999', days: '12 Days', rating: '5.0', img: 'https://images.unsplash.com/photo-1557800636-894a64c1696f?w=400&q=80' },
  { name: 'Haridwar Rishikesh', region: 'Uttarakhand', category: 'spiritual', type: 'spiritual', price: '₹17,999', days: '4 Days', rating: '4.8', img: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=400&q=80' },
  { name: 'Badrinath', region: 'Uttarakhand', category: 'spiritual', type: 'spiritual', price: '₹26,999', days: '5 Days', rating: '4.9', img: 'https://images.unsplash.com/photo-1561361058-c24cecae35ca?w=400&q=80' },
  { name: 'Varanasi', region: 'Uttar Pradesh', category: 'spiritual', type: 'spiritual', price: '₹12,999', days: '3 Days', rating: '4.8', img: 'https://images.unsplash.com/photo-1585506942812-e72b29cef752?w=400&q=80' },
  // International
  { name: 'Bali', region: 'Indonesia', category: 'international', type: 'beach', price: '₹19,999', days: '5 Days', rating: '4.9', img: 'https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?w=400&q=80' },
  { name: 'Thailand', region: 'International', category: 'international', type: 'beach', price: '₹26,999', days: '6 Days', rating: '4.8', img: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=400&q=80' },
  { name: 'Dubai', region: 'UAE', category: 'international', type: 'heritage', price: '₹55,000', days: '5 Days', rating: '4.7', img: 'https://images.unsplash.com/photo-1538948279171-2ae89e5bcbe6?w=400&q=80' },
  { name: 'Singapore', region: 'International', category: 'international', type: 'city', price: '₹89,999', days: '5 Days', rating: '4.8', img: 'https://images.unsplash.com/photo-1525625293386-3f8f99389edd?w=400&q=80' },
  { name: 'Malaysia', region: 'International', category: 'international', type: 'city', price: '₹45,500', days: '6 Days', rating: '4.6', img: 'https://images.unsplash.com/photo-1596422846543-75c6fc197f07?w=400&q=80' },
  { name: 'Vietnam', region: 'International', category: 'international', type: 'heritage', price: '₹53,999', days: '7 Days', rating: '4.7', img: 'https://images.unsplash.com/photo-1528360983277-13d401cdc186?w=400&q=80' },
  { name: 'Switzerland', region: 'Europe', category: 'international', type: 'mountain', price: '₹1,45,000', days: '7 Days', rating: '4.9', img: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&q=80' },
  { name: 'London', region: 'UK', category: 'international', type: 'city', price: '₹1,20,000', days: '7 Days', rating: '4.8', img: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=400&q=80' },
  { name: 'Italy', region: 'Europe', category: 'international', type: 'heritage', price: '₹1,35,000', days: '8 Days', rating: '4.9', img: 'https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?w=400&q=80' },
  { name: 'Bhutan', region: 'International', category: 'international', type: 'mountain', price: '₹29,999', days: '5 Days', rating: '4.8', img: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&q=80' },
  { name: 'Sri Lanka', region: 'International', category: 'international', type: 'beach', price: '₹32,999', days: '6 Days', rating: '4.7', img: 'https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?w=400&q=80' },
];

// ---- SEARCH SUGGESTIONS ----
const searchInput = document.getElementById('searchInput');
const searchSuggestions = document.getElementById('searchSuggestions');

searchInput.addEventListener('input', () => {
  const query = searchInput.value.trim().toLowerCase();
  searchSuggestions.innerHTML = '';

  if (query.length < 1) {
    searchSuggestions.classList.remove('active');
    return;
  }

  const filtered = destinations.filter(d =>
    d.name.toLowerCase().includes(query) ||
    d.region.toLowerCase().includes(query) ||
    d.type.toLowerCase().includes(query) ||
    d.category.toLowerCase().includes(query)
  ).slice(0, 8);

  if (filtered.length === 0) {
    searchSuggestions.innerHTML = '<div class="suggestion-item"><i class="fas fa-search"></i><span>No results found</span></div>';
  } else {
    filtered.forEach(dest => {
      const item = document.createElement('div');
      item.className = 'suggestion-item';
      item.innerHTML = `
        <i class="fas fa-map-marker-alt"></i>
        <span>${dest.name}</span>
        <small>${dest.region} • ${dest.price}</small>
      `;
      item.addEventListener('click', () => {
        searchInput.value = dest.name;
        searchSuggestions.classList.remove('active');
        performSearch(dest.name);
      });
      searchSuggestions.appendChild(item);
    });
  }
  searchSuggestions.classList.add('active');
});

// Hide suggestions on outside click
document.addEventListener('click', (e) => {
  if (!e.target.closest('.search-field')) {
    searchSuggestions.classList.remove('active');
  }
});

// ---- PERFORM SEARCH ----
function performSearch(query) {
  const searchResultsSection = document.getElementById('searchResults');
  const resultsGrid = document.getElementById('resultsGrid');
  const resultsTitle = document.getElementById('searchResultsTitle');

  const q = (query || searchInput.value).trim().toLowerCase();
  const tab = activeTab;

  let filtered = destinations;

  // Filter by tab
  if (tab !== 'all') {
    filtered = filtered.filter(d => d.category === tab);
  }

  // Filter by query
  if (q.length > 0) {
    filtered = filtered.filter(d =>
      d.name.toLowerCase().includes(q) ||
      d.region.toLowerCase().includes(q) ||
      d.type.toLowerCase().includes(q)
    );
  }

  searchResultsSection.style.display = 'block';

  if (filtered.length === 0) {
    resultsTitle.textContent = `No results found for "${q}"`;
    resultsGrid.innerHTML = '<p style="color:#777;grid-column:1/-1;">Try a different destination name, e.g. Kashmir, Bali, Goa</p>';
    return;
  }

  resultsTitle.textContent = q
    ? `${filtered.length} result${filtered.length > 1 ? 's' : ''} for "${q}"`
    : `Showing ${filtered.length} destinations`;

  resultsGrid.innerHTML = '';
  filtered.forEach(dest => {
    const card = document.createElement('div');
    card.className = 'result-card';
    card.innerHTML = `
      <img src="${dest.img}" alt="${dest.name}" loading="lazy" style="height:160px;object-fit:cover;width:100%;"/>
      <div class="result-card-info">
        <h4>${dest.name}</h4>
        <p><i class="fas fa-map-marker-alt" style="color:#e85d04;margin-right:4px;"></i>${dest.region} &nbsp;|&nbsp; ${dest.days}</p>
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <span style="color:#e85d04;font-weight:700;">${dest.price}</span>
          <span style="color:#f4a261;font-size:0.8rem;"><i class="fas fa-star"></i> ${dest.rating}</span>
        </div>
      </div>
    `;
    card.addEventListener('click', () => {
      document.getElementById('contact').scrollIntoView({ behavior: 'smooth' });
    });
    resultsGrid.appendChild(card);
  });

  searchResultsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

document.getElementById('searchBtn').addEventListener('click', () => performSearch());

searchInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    searchSuggestions.classList.remove('active');
    performSearch();
  }
});

// ---- TESTIMONIALS SLIDER ----
const track = document.getElementById('testimonialTrack');
const tCards = track.querySelectorAll('.testimonial-card');
let tIndex = 0;

function getVisibleCount() {
  return window.innerWidth < 768 ? 1 : window.innerWidth < 1024 ? 2 : 3;
}

function updateTestimonials() {
  const visibleCount = getVisibleCount();
  const maxIndex = tCards.length - visibleCount;
  if (tIndex > maxIndex) tIndex = maxIndex;
  if (tIndex < 0) tIndex = 0;
  const cardWidth = track.parentElement.offsetWidth / visibleCount;
  track.style.transform = `translateX(-${tIndex * (cardWidth + 24)}px)`;
}

document.getElementById('tNext').addEventListener('click', () => {
  const visibleCount = getVisibleCount();
  if (tIndex < tCards.length - visibleCount) tIndex++;
  updateTestimonials();
});

document.getElementById('tPrev').addEventListener('click', () => {
  if (tIndex > 0) tIndex--;
  updateTestimonials();
});

window.addEventListener('resize', updateTestimonials);

// Auto scroll testimonials
setInterval(() => {
  const visibleCount = getVisibleCount();
  tIndex = tIndex < tCards.length - visibleCount ? tIndex + 1 : 0;
  updateTestimonials();
}, 4500);

// ---- FAQ ACCORDION ----
const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {
  const btn = item.querySelector('.faq-q');
  const answer = item.querySelector('.faq-a');

  btn.addEventListener('click', () => {
    const isOpen = btn.classList.contains('open');

    // Close all
    faqItems.forEach(i => {
      i.querySelector('.faq-q').classList.remove('open');
      i.querySelector('.faq-a').classList.remove('open');
    });

    // Toggle current
    if (!isOpen) {
      btn.classList.add('open');
      answer.classList.add('open');
    }
  });
});

// ---- CONTACT FORM ----
const contactForm = document.getElementById('contactForm');
const formSuccess = document.getElementById('formSuccess');

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const btn = contactForm.querySelector('.btn-submit');
  btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending…';
  btn.disabled = true;

  setTimeout(() => {
    btn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Enquiry';
    btn.disabled = false;
    formSuccess.style.display = 'flex';
    contactForm.reset();
    setTimeout(() => { formSuccess.style.display = 'none'; }, 5000);
  }, 1800);
});

// ---- NEWSLETTER ----
document.getElementById('newsletterBtn').addEventListener('click', () => {
  const emailInput = document.getElementById('newsletterEmail');
  const email = emailInput.value.trim();
  const btn = document.getElementById('newsletterBtn');

  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    emailInput.style.outline = '3px solid #fff';
    emailInput.style.outlineOffset = '2px';
    emailInput.placeholder = 'Please enter a valid email!';
    setTimeout(() => {
      emailInput.style.outline = '';
      emailInput.placeholder = 'Enter your email address';
    }, 2500);
    return;
  }

  btn.innerHTML = '<i class="fas fa-check"></i> Subscribed!';
  btn.style.background = '#2a9d8f';
  emailInput.value = '';
  setTimeout(() => {
    btn.innerHTML = 'Subscribe <i class="fas fa-arrow-right"></i>';
    btn.style.background = '';
  }, 3000);
});

// ---- SCROLL REVEAL ANIMATION ----
const revealElements = document.querySelectorAll(
  '.dest-card, .why-card, .package-card, .spiritual-card, .stat-item, .faq-item'
);

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, idx) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }, idx * 60);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

revealElements.forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(28px)';
  el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
  revealObserver.observe(el);
});

// ---- SMOOTH ANCHOR SCROLL for all # links ----
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

// ---- ACTIVE NAV HIGHLIGHT on scroll ----
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop - 100;
    if (window.scrollY >= sectionTop) current = section.getAttribute('id');
  });

  document.querySelectorAll('.nav-links a').forEach(link => {
    link.style.color = '';
    if (link.getAttribute('href') === `#${current}`) {
      link.style.color = '#e85d04';
    }
  });
});

// ---- TOUCH SWIPE SUPPORT for Hero Slider ----
let touchStartX = 0;
let touchEndX = 0;
const heroSlider = document.getElementById('heroSlider');

heroSlider.addEventListener('touchstart', e => { touchStartX = e.changedTouches[0].screenX; }, { passive: true });
heroSlider.addEventListener('touchend', e => {
  touchEndX = e.changedTouches[0].screenX;
  const diff = touchStartX - touchEndX;
  if (Math.abs(diff) > 50) {
    if (diff > 0) nextSlide();
    else prevSlide();
    resetAutoSlide();
  }
});

// ---- TOUCH SWIPE for Testimonials ----
let tTouchStartX = 0;
track.addEventListener('touchstart', e => { tTouchStartX = e.changedTouches[0].screenX; }, { passive: true });
track.addEventListener('touchend', e => {
  const diff = tTouchStartX - e.changedTouches[0].screenX;
  if (Math.abs(diff) > 40) {
    const visibleCount = getVisibleCount();
    if (diff > 0 && tIndex < tCards.length - visibleCount) tIndex++;
    else if (diff < 0 && tIndex > 0) tIndex--;
    updateTestimonials();
  }
});

// ---- SEARCH INPUT KEYBOARD NAVIGATION ----
let suggestionIndex = -1;
searchInput.addEventListener('keydown', (e) => {
  const items = searchSuggestions.querySelectorAll('.suggestion-item');
  if (!items.length) return;

  if (e.key === 'ArrowDown') {
    e.preventDefault();
    suggestionIndex = Math.min(suggestionIndex + 1, items.length - 1);
    items.forEach((item, i) => item.style.background = i === suggestionIndex ? '#fdf6f0' : '');
    if (items[suggestionIndex]) searchInput.value = items[suggestionIndex].querySelector('span').textContent;
  } else if (e.key === 'ArrowUp') {
    e.preventDefault();
    suggestionIndex = Math.max(suggestionIndex - 1, 0);
    items.forEach((item, i) => item.style.background = i === suggestionIndex ? '#fdf6f0' : '');
    if (items[suggestionIndex]) searchInput.value = items[suggestionIndex].querySelector('span').textContent;
  } else if (e.key === 'Escape') {
    searchSuggestions.classList.remove('active');
    suggestionIndex = -1;
  }
});

// Reset suggestion index on new input
searchInput.addEventListener('input', () => { suggestionIndex = -1; });

// ---- CONSOLE GREETING ----
console.log('%c🌏 WanderLust Travels', 'font-size:1.4rem;color:#e85d04;font-weight:bold;');
console.log('%cBuilt for Sarangi Technologies Internship Project', 'color:#555;font-size:0.9rem;');