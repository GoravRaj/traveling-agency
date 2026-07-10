//   TOUR DATA  

const tours = [
    {
        title: "Placeholder Trek — Lorem Ipsum Trail",
        route: "City A → City A",
        duration: "2N-3D",
        dates: "5 Jun, 12 Jun, 19 Jun...",
        price: "$299",
        img: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=500&q=70"
    },
    {
        title: "Dolor Sit Valley & Amet Trip",
        route: "City A → City A",
        duration: "2N-3D",
        dates: "5 Jun, 12 Jun, 19 Jun...",
        price: "$299",
        img: "https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=500&q=70"
    },
    {
        title: "Consectetur Weekend Getaway",
        route: "City B → City B",
        duration: "1N-2D",
        dates: "5 Jun, 12 Jun, 19 Jun...",
        price: "$149",
        img: "https://images.unsplash.com/photo-1452421822248-d4c2b47f0c81?w=500&q=70"
    },
    {
        title: "Adipiscing Trek & Highlands",
        route: "City A → City A",
        duration: "2N-3D",
        dates: "5 Jun, 12 Jun, 19 Jun...",
        price: "$329",
        img: "https://images.unsplash.com/photo-1469521669194-babb45599def?w=500&q=70"
    },
    {
        title: "Elit Adventure Sports Package",
        route: "City C → City C",
        duration: "1N-2D",
        dates: "5 Jun, 12 Jun, 19 Jun...",
        price: "$399",
        img: "https://images.unsplash.com/photo-1503220317375-aaad61436b1b?w=500&q=70"
    },
    {
        title: "Sed Eiusmod Mountain Expedition",
        route: "City A → City A",
        duration: "6N-7D",
        dates: "17 Oct, 24 Oct, 31 Oct...",
        price: "$749",
        img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500&q=70"
    },
    {
        title: "Tempor Incididunt Sacred Tour",
        route: "City B → City B",
        duration: "3N-4D",
        dates: "5 Jun, 12 Jun, 19 Jun...",
        price: "$449",
        img: "https://images.unsplash.com/photo-1580654843061-8b96fbf51ce5?w=500&q=70"
    },
    {
        title: "Labore Dolore Scenic Valley",
        route: "City A → City A",
        duration: "3N-4D",
        dates: "5 Jun, 12 Jun, 19 Jun...",
        price: "$499",
        img: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500&q=70"
    },
];


//   GENERIC CAROUSEL FACTORY

/**
 * initCarousel(trackId, dotsId, prevId, nextId, options)
 *
 * options.visibleFn  — () => number of visible slides right now
 * options.autoMs     — auto-advance interval in ms (0 = off)
 */
function initCarousel(trackId, dotsId, prevBtnId, nextBtnId, options = {}) {
    const track = document.getElementById(trackId);
    const dotsWrap = document.getElementById(dotsId);
    const prevBtn = document.getElementById(prevBtnId);
    const nextBtn = document.getElementById(nextBtnId);

    if (!track) return;

    const slides = Array.from(track.children);
    const autoMs = options.autoMs ?? 0;
    const visibleFn = options.visibleFn ?? (() => 1);

    let current = 0;
    let autoTimer = null;

    /* ---- helpers ---- */
    function slideWidth() {
        const s = slides[0];
        if (!s) return 0;
        const gap = parseFloat(getComputedStyle(track).gap) || 20;
        return s.getBoundingClientRect().width + gap;
    }

    function maxSlide() {
        return Math.max(0, slides.length - visibleFn());
    }

    function buildDots() {
        dotsWrap.innerHTML = '';
        for (let i = 0; i <= maxSlide(); i++) {
            const d = document.createElement('button');
            d.className = 'car-dot' + (i === 0 ? ' active' : '');
            d.setAttribute('aria-label', `Go to slide ${i + 1}`);
            d.setAttribute('role', 'tab');
            d.onclick = () => goTo(i);
            dotsWrap.appendChild(d);
        }
    }

    function updateDots() {
        dotsWrap.querySelectorAll('.car-dot').forEach((d, i) =>
            d.classList.toggle('active', i === current)
        );
    }

    function updateButtons() {
        if (prevBtn) prevBtn.disabled = current === 0;
        if (nextBtn) nextBtn.disabled = current >= maxSlide();
    }

    function goTo(n) {
        current = Math.max(0, Math.min(n, maxSlide()));
        track.style.transform = `translateX(-${current * slideWidth()}px)`;
        updateDots();
        updateButtons();
    }

    /* ---- arrow buttons ---- */
    if (prevBtn) prevBtn.onclick = () => { goTo(current - 1); resetAuto(); };
    if (nextBtn) nextBtn.onclick = () => { goTo(current + 1); resetAuto(); };

    /* ---- auto advance ---- */
    function startAuto() {
        if (!autoMs) return;
        autoTimer = setInterval(() => goTo(current >= maxSlide() ? 0 : current + 1), autoMs);
    }
    function resetAuto() {
        clearInterval(autoTimer);
        startAuto();
    }

    track.addEventListener('mouseenter', () => clearInterval(autoTimer));
    track.addEventListener('mouseleave', startAuto);

    /* ---- touch swipe ---- */
    let tx = 0;
    track.addEventListener('touchstart', e => { tx = e.touches[0].clientX; }, { passive: true });
    track.addEventListener('touchend', e => {
        const dx = e.changedTouches[0].clientX - tx;
        if (Math.abs(dx) > 40) { goTo(dx < 0 ? current + 1 : current - 1); resetAuto(); }
    });

    /* ---- keyboard ---- */
    track.parentElement.addEventListener('keydown', e => {
        if (e.key === 'ArrowLeft') { goTo(current - 1); resetAuto(); }
        if (e.key === 'ArrowRight') { goTo(current + 1); resetAuto(); }
    });

    /* ---- recalc on resize ---- */
    const ro = new ResizeObserver(() => {
        buildDots();
        goTo(Math.min(current, maxSlide()));
    });
    ro.observe(track.parentElement);

    /* ---- init ---- */
    buildDots();
    updateButtons();
    startAuto();
}


//   CATEGORIES CAROUSEL

function initCatCarousel() {
    initCarousel(
        'cat-track', 'cat-dots',
        'cat-carousel-prev', 'cat-carousel-next',
        {
            autoMs: 4000,
            visibleFn: () => {
                const w = window.innerWidth;
                if (w <= 600) return 1;
                if (w <= 900) return 2;
                return 3;
            }
        }
    );
}


//   TOURS — render then init carousel

function renderTours() {
    const track = document.getElementById('tours-track');
    if (!track) return;

    track.innerHTML = tours.map(t => `
      <article class="tour-card">
        <div class="tour-thumb">
          <img src="${t.img}" alt="${t.title}" loading="lazy">
          <span class="tour-badge">Group Trip</span>
          <span class="tour-duration">${t.duration}</span>
        </div>
        <div class="tour-body">
          <div class="tour-route">${t.route}</div>
          <h3 class="tour-title">${t.title}</h3>
          <div class="tour-meta">
            <div class="tour-dates">📅 ${t.dates}</div>
            <div class="tour-price">${t.price} <span>/Person</span></div>
          </div>
        </div>
        <div class="tour-actions">
          <a href="tel:+18005550199" class="btn-call">📞 Call Us</a>
          <a href="#" class="btn-callback">Request Callback</a>
        </div>
      </article>
    `).join('');

    initCarousel(
        'tours-track', 'tours-dots',
        'tours-carousel-prev', 'tours-carousel-next',
        {
            autoMs: 5000,
            visibleFn: () => {
                const w = window.innerWidth;
                if (w <= 600) return 1;
                if (w <= 900) return 2;
                if (w <= 1100) return 3;
                return 4;
            }
        }
    );
}

/* 
   Give each carousel its own prev/next IDs
   (inject them from JS so HTML stays clean)
*/
function wireCarouselButtons() {
    [
        { carId: 'cat-carousel', prevId: 'cat-carousel-prev', nextId: 'cat-carousel-next' },
        { carId: 'tours-carousel', prevId: 'tours-carousel-prev', nextId: 'tours-carousel-next' },
    ].forEach(({ carId, prevId, nextId }) => {
        const car = document.getElementById(carId);
        if (!car) return;
        const [prev, next] = car.querySelectorAll('.car-btn');
        if (prev) prev.id = prevId;
        if (next) next.id = nextId;
        const dots = car.querySelector('.car-dots');
        if (dots) dots.id = carId === 'cat-carousel' ? 'cat-dots' : 'tours-dots';
    });
}


//   SCROLL REVEAL

function observeReveal() {
    const io = new IntersectionObserver((entries) => {
        entries.forEach(e => {
            if (e.isIntersecting) {
                const delay = e.target.style.getPropertyValue('--d') || '0s';
                e.target.style.transitionDelay = delay;
                e.target.classList.add('visible');
                io.unobserve(e.target);
            }
        });
    }, { threshold: .12 });
    document.querySelectorAll('.reveal').forEach(el => io.observe(el));
}


//   ANIMATED COUNTERS

function animateCounters() {
    const io = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            const el = entry.target;
            const target = parseInt(el.dataset.count);
            let start = 0;
            const step = Math.ceil(target / 60);
            const timer = setInterval(() => {
                start = Math.min(start + step, target);
                el.textContent = (target >= 1000 ? start.toLocaleString() : start) + '+';
                if (start >= target) clearInterval(timer);
            }, 25);
            io.unobserve(el);
        });
    }, { threshold: .5 });
    document.querySelectorAll('[data-count]').forEach(el => io.observe(el));
}

//   TESTIMONIAL SLIDER  (existing logic, unchanged)

function initTestiSlider() {
    const track = document.getElementById('testi-track');
    const dotsWrap = document.getElementById('testi-dots');
    if (!track) return;

    const cards = track.querySelectorAll('.testi-card');
    const cardWidth = 380 + 24;
    let current = 0;
    const visible = () => Math.floor(track.parentElement.offsetWidth / cardWidth) || 1;
    const maxSlide = Math.max(0, cards.length - visible());

    for (let i = 0; i <= maxSlide; i++) {
        const d = document.createElement('button');
        d.className = 'testi-dot' + (i === 0 ? ' active' : '');
        d.setAttribute('aria-label', `Go to slide ${i + 1}`);
        d.setAttribute('role', 'tab');
        d.onclick = () => goTo(i);
        dotsWrap.appendChild(d);
    }

    function goTo(n) {
        current = Math.max(0, Math.min(n, maxSlide));
        track.style.transform = `translateX(-${current * cardWidth}px)`;
        dotsWrap.querySelectorAll('.testi-dot').forEach((d, i) =>
            d.classList.toggle('active', i === current)
        );
    }

    document.getElementById('testi-prev').onclick = () => goTo(current - 1);
    document.getElementById('testi-next').onclick = () => goTo(current + 1);

    let timer = setInterval(() => goTo(current >= maxSlide ? 0 : current + 1), 4500);
    track.addEventListener('mouseenter', () => clearInterval(timer));
    track.addEventListener('mouseleave', () => {
        timer = setInterval(() => goTo(current >= maxSlide ? 0 : current + 1), 4500);
    });

    let tx = 0;
    track.addEventListener('touchstart', e => { tx = e.touches[0].clientX; }, { passive: true });
    track.addEventListener('touchend', e => {
        const dx = e.changedTouches[0].clientX - tx;
        if (Math.abs(dx) > 40) goTo(dx < 0 ? current + 1 : current - 1);
    });
}


//   MOBILE NAV

function initMobileNav() {
    const btn = document.getElementById('hamburger-btn');
    const nav = document.getElementById('mobile-nav');
    if (!btn || !nav) return;

    btn.addEventListener('click', () => {
        const isOpen = nav.classList.toggle('open');
        btn.classList.toggle('open', isOpen);
        btn.setAttribute('aria-expanded', isOpen);
        document.body.style.overflow = isOpen ? 'hidden' : '';
    });

    nav.addEventListener('click', e => {
        if (e.target === nav) {
            nav.classList.remove('open');
            btn.classList.remove('open');
            btn.setAttribute('aria-expanded', 'false');
            document.body.style.overflow = '';
        }
    });
}


//   NEWSLETTER

function handleNewsletter(e) {
    e.preventDefault();
    const btn = e.target.querySelector('button');
    btn.textContent = '✅ Subscribed!';
    btn.disabled = true;
    e.target.reset();
}


//   INIT
document.addEventListener('DOMContentLoaded', () => {
    // Wire up carousel button IDs before initialising
    wireCarouselButtons();

    // Render tours into the carousel track, then init its carousel
    renderTours();

    initCatCarousel();


    observeReveal();
    animateCounters();
    initTestiSlider();
    initMobileNav();

    // Hero zoom animation
    document.getElementById('hero')?.classList.add('loaded');
});

