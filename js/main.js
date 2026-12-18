// --- 0. Fixed Top Bar (Announcement Bar + Navigation Menu) Scroll State ---
const fixedTopBar = document.getElementById('fixed-top-bar');
function updateTopBarOnScroll() {
  if (window.scrollY > 40) {
    fixedTopBar.classList.add('scrolled');
  } else {
    fixedTopBar.classList.remove('scrolled');
  }
}
window.addEventListener('scroll', updateTopBarOnScroll, { passive: true });
updateTopBarOnScroll();

// --- 1. Hero Slider Logic ---
const slideData = [
  {
    eyebrow: 'ICAR-IARI • EARTH OBSERVATION & AGRO-MODELING',
    title: 'From Pixels to Harvest:<br /><span class="text-amberCreams">Revolutionizing Agriculture</span><br />through <span class="text-amberCreams">Remote Sensing</span>',
    desc: 'Unveiling Agricultural Insights: Explore Burnt Area Analytics, Crop Monitoring, and Satellite Data across India.',
    num: '01',
    label: 'Slide 01 of 03'
  },
  {
    eyebrow: 'PRECISION AGRONOMY • SENTINEL & LANDSAT',
    title: 'Real-Time Insights for<br /><span class="text-amberCreams">Sustainable Crop Health</span><br />&amp; <span class="text-amberCreams">Soil Monitoring</span>',
    desc: 'Daily NDVI, EVI, and soil moisture datasets empowering farmers, researchers, and policymakers nationwide.',
    num: '02',
    label: 'Slide 02 of 03'
  },
  {
    eyebrow: 'POLICY SUPPORT • NORTHERN INDIA',
    title: 'Tracking Active Fires:<br /><span class="text-amberCreams">Burnt Area Analytics</span><br />&amp; <span class="text-amberCreams">Residue Management</span>',
    desc: 'Near-real-time satellite detection of crop residue burning across Punjab, Haryana, and Uttar Pradesh.',
    num: '03',
    label: 'Slide 03 of 03'
  }
];

let currentSlide = 0;
const slides = document.querySelectorAll('.hero-slide');
const dots = document.querySelectorAll('#slide-dots button');
const heroEyebrow = document.getElementById('hero-eyebrow');
const heroTitle = document.getElementById('hero-title');
const heroDesc = document.getElementById('hero-desc');
const slideNum = document.getElementById('slide-num');
const slideLabel = document.getElementById('slide-label');

function goToSlide(index) {
  currentSlide = (index + slides.length) % slides.length;
  slides.forEach((s, i) => s.classList.toggle('active', i === currentSlide));
  dots.forEach((d, i) => {
    if (i === currentSlide) {
      d.className = 'w-6 h-1.5 rounded-full bg-white transition-all';
    } else {
      d.className = 'w-1.5 h-1.5 rounded-full bg-white/40 hover:bg-white/70 transition-all';
    }
  });
  const data = slideData[currentSlide];
  heroEyebrow.textContent = data.eyebrow;
  heroTitle.innerHTML = data.title;
  heroDesc.textContent = data.desc;
  slideNum.textContent = data.num;
  slideLabel.textContent = data.label;
}

document.getElementById('next-slide').addEventListener('click', () => goToSlide(currentSlide + 1));
document.getElementById('prev-slide').addEventListener('click', () => goToSlide(currentSlide - 1));
dots.forEach(dot => {
  dot.addEventListener('click', () => goToSlide(parseInt(dot.dataset.index, 10)));
});
setInterval(() => goToSlide(currentSlide + 1), 7000);

// --- 2. Mobile Menu Toggle ---
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');
mobileMenuBtn.addEventListener('click', () => {
  mobileMenu.classList.toggle('hidden');
});

// Close mobile menu when a link is clicked (better UX on phones)
mobileMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.add('hidden');
  });
});

// Close mobile menu on resize to desktop
window.addEventListener('resize', () => {
  if (window.innerWidth >= 1280) {
    mobileMenu.classList.add('hidden');
  }
}, { passive: true });

// --- 3. Accordion Logic ---
const accordionItems = document.querySelectorAll('.accordion-item');
accordionItems.forEach(item => {
  const trigger = item.querySelector('.accordion-trigger');
  trigger.addEventListener('click', () => {
    const isActive = item.classList.contains('active');
    accordionItems.forEach(i => i.classList.remove('active'));
    if (!isActive) {
      item.classList.add('active');
    }
  });
});

// --- 4. Custom Info Modal ---
const infoModal = document.getElementById('info-modal');
const modalTitle = document.getElementById('modal-title');
const modalBody = document.getElementById('modal-body');

function openInfoModal(title, message) {
  modalTitle.textContent = title;
  modalBody.textContent = message;
  infoModal.classList.remove('hidden');
  infoModal.classList.add('flex');
  // Prevent body scroll when modal open
  document.body.style.overflow = 'hidden';
}

function closeInfoModal() {
  infoModal.classList.add('hidden');
  infoModal.classList.remove('flex');
  document.body.style.overflow = '';
}

document.getElementById('close-modal').addEventListener('click', closeInfoModal);
document.getElementById('modal-ok-btn').addEventListener('click', closeInfoModal);
infoModal.addEventListener('click', (e) => {
  if (e.target === infoModal) closeInfoModal();
});

// --- 5. Partner Logo Slider Manual Controls ---
const partnerViewport = document.getElementById('partner-viewport');
const partnerPrev = document.getElementById('partner-prev');
const partnerNext = document.getElementById('partner-next');

function partnerScrollAmount() {
  // Responsive scroll step based on viewport
  if (window.innerWidth < 480) return 180;
  if (window.innerWidth < 768) return 210;
  return 240;
}

if (partnerViewport && partnerPrev && partnerNext) {
  partnerPrev.addEventListener('click', () => {
    partnerViewport.scrollBy({ left: -partnerScrollAmount(), behavior: 'smooth' });
  });
  partnerNext.addEventListener('click', () => {
    partnerViewport.scrollBy({ left: partnerScrollAmount(), behavior: 'smooth' });
  });
}

// --- 6. Data Driven Insights Icon Hover / Click Popover ---
(function () {
  const iconGroup = document.querySelector('#burnt-area .group');
  if (!iconGroup) return;

  const trigger = iconGroup.querySelector('[role="button"]');
  const popover = document.getElementById('data-insights-tooltip');
  if (!trigger || !popover) return;

  // Toggle on click/tap (helps on touch devices where hover is unreliable)
  trigger.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = iconGroup.classList.contains('popover-open');
    // Close any other open state first
    iconGroup.classList.toggle('popover-open', !isOpen);
  });

  // Close when clicking outside
  document.addEventListener('click', (e) => {
    if (!iconGroup.contains(e.target)) {
      iconGroup.classList.remove('popover-open');
    }
  });

  // Close on Escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      iconGroup.classList.remove('popover-open');
      closeInfoModal();
    }
  });
})();


(() => {
  const header = document.querySelector('header, .site-header');
  const heroCard = document.querySelector('.hero-card, .hero-overlay, .hero-content-card');
  const scrollThreshold = 80;

  function updateScrollState() {
    const scrolled = window.scrollY > scrollThreshold;

    if (header) {
      header.classList.toggle('is-scrolled', scrolled);
    }
    document.body.classList.toggle('is-scrolled', scrolled);

    if (heroCard && window.scrollY > 24) {
      heroCard.classList.add('is-revealed');
    }
  }

  window.addEventListener('scroll', updateScrollState, { passive: true });
  updateScrollState();
})();