/* ═══════════════════════════════════════════════════════
   CEYLON HERBAL WELLNESS — JavaScript Engine
   Scroll animations, 3D tilt, magnetic buttons,
   booking modal, WhatsApp/Email integration
   ═══════════════════════════════════════════════════════ */

// ─── Configuration ───
const CONFIG = {
    whatsappNumber: '94XXXXXXXXXX', // Replace with actual number
    email: 'info@ceylonherbalwellness.com', // Replace with actual email
    businessName: 'Ceylon Herbal Wellness',
};

// ═══════════════════════════════════════════════════════
// PRELOADER
// ═══════════════════════════════════════════════════════
window.addEventListener('load', () => {
    const preloader = document.getElementById('preloader');
    setTimeout(() => {
        preloader.classList.add('hidden');
        document.body.style.overflow = '';
        initScrollAnimations();
        initCounters();
    }, 2800);
});

// Prevent scroll during preload
document.body.style.overflow = 'hidden';

// ═══════════════════════════════════════════════════════
// NAVBAR — Scroll behavior + hamburger
// ═══════════════════════════════════════════════════════
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinks = document.querySelector('.nav-links');

window.addEventListener('scroll', () => {
    if (window.scrollY > 80) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('active');
});

// Close mobile menu on link click
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
    });
});

// ═══════════════════════════════════════════════════════
// SMOOTH SCROLL for anchor links
// ═══════════════════════════════════════════════════════
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 80;
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// ═══════════════════════════════════════════════════════
// SCROLL REVEAL ANIMATIONS — IntersectionObserver
// ═══════════════════════════════════════════════════════
function initScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });

    // Observe all scroll-reveal elements
    document.querySelectorAll('.scroll-reveal').forEach(el => observer.observe(el));

    // Special observers for art elements
    const artObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.3 });

    document.querySelectorAll('.about-art, .footer-heritage, .footer, .vine-divider, .kandyan-art-section').forEach(el => {
        artObserver.observe(el);
    });
}

// ═══════════════════════════════════════════════════════
// COUNTER ANIMATION — Animate numbers on scroll
// ═══════════════════════════════════════════════════════
function initCounters() {
    const counters = document.querySelectorAll('.counter');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(counter => observer.observe(counter));
}

function animateCounter(el) {
    const target = parseInt(el.dataset.target);
    const duration = 2000;
    const startTime = performance.now();

    function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        // Ease out cubic
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.floor(eased * target);
        el.textContent = current.toLocaleString();

        if (progress < 1) {
            requestAnimationFrame(update);
        } else {
            el.textContent = target.toLocaleString();
        }
    }
    requestAnimationFrame(update);
}

// ═══════════════════════════════════════════════════════
// 3D TILT CARD EFFECT
// ═══════════════════════════════════════════════════════
document.querySelectorAll('.tilt-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;

        const rotateX = ((y - centerY) / centerY) * -6;
        const rotateY = ((x - centerX) / centerX) * 6;

        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
    });

    card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
    });
});

// ═══════════════════════════════════════════════════════
// MAGNETIC BUTTONS
// ═══════════════════════════════════════════════════════
document.querySelectorAll('.magnetic-btn').forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const xPercent = (x / rect.width) * 100;
        const yPercent = (y / rect.height) * 100;

        btn.style.setProperty('--x', `${xPercent}%`);
        btn.style.setProperty('--y', `${yPercent}%`);

        // Subtle magnetic pull
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const moveX = ((x - centerX) / centerX) * 3;
        const moveY = ((y - centerY) / centerY) * 3;
        btn.style.transform = `translate(${moveX}px, ${moveY}px)`;
    });

    btn.addEventListener('mouseleave', () => {
        btn.style.transform = 'translate(0, 0)';
    });
});

// ═══════════════════════════════════════════════════════
// BOOKING MODAL
// ═══════════════════════════════════════════════════════
const bookingModal = document.getElementById('bookingModal');
const servicePick = document.getElementById('servicePick');
const bookDate = document.getElementById('bookDate');
const bookTime = document.getElementById('bookTime');
const bookName = document.getElementById('bookName');

// Set minimum date to today
const today = new Date().toISOString().split('T')[0];
bookDate.setAttribute('min', today);

function openBookingModal(serviceName) {
    bookingModal.classList.add('active');
    document.body.style.overflow = 'hidden';
    if (serviceName) {
        servicePick.value = serviceName;
    }
}

function closeBookingModal() {
    bookingModal.classList.remove('active');
    document.body.style.overflow = '';
}

// Close modal on background click
bookingModal.addEventListener('click', (e) => {
    if (e.target === bookingModal) {
        closeBookingModal();
    }
});

// Close modal on Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeBookingModal();
});

// Quick book from service card
function bookService(serviceName) {
    openBookingModal(serviceName);
}

// ═══════════════════════════════════════════════════════
// WHATSAPP BOOKING
// ═══════════════════════════════════════════════════════
function bookViaWhatsApp() {
    const service = servicePick.value;
    const date = bookDate.value;
    const time = bookTime.value;
    const name = bookName.value;

    if (!service || !date || !time || !name) {
        highlightEmptyFields();
        return;
    }

    const formattedDate = new Date(date).toLocaleDateString('en-GB', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });

    const message = `Hi ${CONFIG.businessName}! 🌿

I would like to book a treatment:

🧖 *Treatment:* ${service}
📅 *Date:* ${formattedDate}
🕐 *Time:* ${time}
👤 *Name:* ${name}

Please confirm my booking. Thank you! 🙏`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappURL = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodedMessage}`;

    window.open(whatsappURL, '_blank');
    closeBookingModal();
}

// ═══════════════════════════════════════════════════════
// EMAIL BOOKING
// ═══════════════════════════════════════════════════════
function bookViaEmail() {
    const service = servicePick.value;
    const date = bookDate.value;
    const time = bookTime.value;
    const name = bookName.value;

    if (!service || !date || !time || !name) {
        highlightEmptyFields();
        return;
    }

    const formattedDate = new Date(date).toLocaleDateString('en-GB', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });

    const subject = `Booking Request: ${service} — ${CONFIG.businessName}`;
    const body = `Dear ${CONFIG.businessName} Team,

I would like to book the following treatment:

Treatment: ${service}
Preferred Date: ${formattedDate}
Preferred Time: ${time}
Name: ${name}

Please confirm my booking at your earliest convenience.

Thank you,
${name}`;

    const mailtoURL = `mailto:${CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    window.location.href = mailtoURL;
    closeBookingModal();
}

// Highlight empty fields
function highlightEmptyFields() {
    const fields = [servicePick, bookDate, bookTime, bookName];
    fields.forEach(field => {
        if (!field.value) {
            field.style.borderColor = '#C0392B';
            field.style.boxShadow = '0 0 0 3px rgba(192,57,43,0.1)';
            setTimeout(() => {
                field.style.borderColor = '';
                field.style.boxShadow = '';
            }, 2000);
        }
    });
}

// ═══════════════════════════════════════════════════════
// PARALLAX on Hero (subtle mouse movement)
// ═══════════════════════════════════════════════════════
const heroContent = document.querySelector('.hero-content');
const heroBgImg = document.querySelector('.hero-bg-img');

document.querySelector('.hero').addEventListener('mousemove', (e) => {
    const xRatio = (e.clientX / window.innerWidth - 0.5) * 2;
    const yRatio = (e.clientY / window.innerHeight - 0.5) * 2;

    if (heroContent) {
        heroContent.style.transform = `translate(${xRatio * -8}px, ${yRatio * -5}px)`;
    }
    if (heroBgImg) {
        heroBgImg.style.transform = `scale(1.04) translate(${xRatio * 5}px, ${yRatio * 3}px)`;
    }
});

// ═══════════════════════════════════════════════════════
// GALLERY LIGHTBOX
// ═══════════════════════════════════════════════════════
document.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('click', () => {
        const img = item.querySelector('img');
        if (!img) return;

        // Create lightbox
        const lightbox = document.createElement('div');
        lightbox.style.cssText = `
            position: fixed; inset: 0; z-index: 9999;
            background: rgba(0,0,0,0.9); display: flex;
            align-items: center; justify-content: center;
            cursor: pointer; animation: fadeIn 0.3s ease;
            padding: 2rem;
        `;
        const lightboxImg = document.createElement('img');
        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt;
        lightboxImg.style.cssText = `
            max-width: 90%; max-height: 90%;
            border-radius: 12px; object-fit: contain;
            box-shadow: 0 20px 60px rgba(0,0,0,0.5);
        `;
        lightbox.appendChild(lightboxImg);
        document.body.appendChild(lightbox);

        lightbox.addEventListener('click', () => {
            lightbox.style.opacity = '0';
            setTimeout(() => lightbox.remove(), 300);
        });
    });
});

// ═══════════════════════════════════════════════════════
// ACTIVE NAV LINK HIGHLIGHTING
// ═══════════════════════════════════════════════════════
const sections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 150;
        if (window.scrollY >= sectionTop) {
            current = section.getAttribute('id');
        }
    });

    document.querySelectorAll('.nav-links a').forEach(link => {
        link.style.color = '';
        if (link.getAttribute('href') === `#${current}`) {
            link.style.color = navbar.classList.contains('scrolled')
                ? '#D4A017'
                : '#D4A017';
        }
    });
});

// ═══════════════════════════════════════════════════════
// LOADING STATE for images
// ═══════════════════════════════════════════════════════
document.querySelectorAll('img[loading="lazy"]').forEach(img => {
    img.addEventListener('load', () => {
        img.style.opacity = '1';
    });
    if (!img.complete) {
        img.style.opacity = '0';
        img.style.transition = 'opacity 0.5s ease';
    }
});

console.log(`
🌿 Ceylon Herbal Wellness
🏝️  Arugam Bay's Sanctuary of Healing
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Website loaded successfully.
`);
