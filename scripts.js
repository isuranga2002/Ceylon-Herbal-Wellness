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
// BOOKING SYSTEM LOGIC — Step 1 Modal + Step 2 Full-Page
// ═══════════════════════════════════════════════════════
const bookingModal = document.getElementById('bookingModal');
const bookingPage = document.getElementById('bookingPage');
const bookName = document.getElementById('bookName');
const bookPhone = document.getElementById('bookPhone');
const servicePick = document.getElementById('servicePick');
const calendarGrid = document.getElementById('calendarGrid');
const currentMonthYear = document.getElementById('currentMonthYear');
const prevMonthBtn = document.getElementById('prevMonth');
const nextMonthBtn = document.getElementById('nextMonth');
const timeSlotsGrid = document.getElementById('timeSlotsGrid');
const selectedDateDisplay = document.getElementById('selectedDateDisplay');
const summaryDate = document.getElementById('summaryDate');
const summaryTime = document.getElementById('summaryTime');

let currentDate = new Date();
let currentMonth = currentDate.getMonth();
let currentYear = currentDate.getFullYear();
let selectedDate = null;
let selectedTime = null;
let selectedServiceName = '';

// ─── Step 1: Open service selection modal ───
function openBookingModal(serviceName) {
    if (!bookingModal) return;
    if (serviceName) {
        // Jump straight to full-page booking view
        selectBookingService(serviceName, '', 'A premium Ayurvedic treatment using traditional Ceylon herbal oils.', 'service-fullbody.jpg', 'Treatment');
        return;
    }
    bookingModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeBookingModal() {
    if (!bookingModal) return;
    bookingModal.classList.remove('active');
    document.body.style.overflow = '';
}

// ─── Step 2: Open full-page booking view ───
// Called when a service card is clicked (name, duration in minutes, description, imgFile, tag)
function selectBookingService(name, duration, desc, imgFile, tag) {
    // Close Step 1 modal
    if (bookingModal) bookingModal.classList.remove('active');

    selectedServiceName = name;
    if (servicePick) servicePick.value = name;

    // Populate the booking page overlay
    const el = (id) => document.getElementById(id);

    if (el('bpServiceName')) el('bpServiceName').textContent = name;
    if (el('bpFormServiceName')) el('bpFormServiceName').textContent = name;
    if (el('bpServiceTag')) el('bpServiceTag').textContent = tag || 'Treatment';
    if (el('bpDuration')) el('bpDuration').textContent = duration ? duration + ' min' : '';
    if (el('bpFormDuration')) el('bpFormDuration').textContent = duration ? duration + ' min session' : '';
    if (el('bpServiceDesc')) el('bpServiceDesc').textContent = desc || '';

    if (el('bpServiceImg')) {
        el('bpServiceImg').src = 'images/' + (imgFile || 'service-fullbody.jpg');
        el('bpServiceImg').alt = name;
    }

    // Reset booking state
    selectedDate = null;
    selectedTime = null;
    if (summaryDate) summaryDate.textContent = 'No date selected';
    if (summaryTime) summaryTime.textContent = 'No time selected';
    if (selectedDateDisplay) selectedDateDisplay.textContent = 'Select a Date';

    // Open the full-page overlay
    if (bookingPage) bookingPage.classList.add('active');
    document.body.style.overflow = 'hidden';

    // Render calendar
    renderCalendar(currentMonth, currentYear);
}

function closeBookingPage() {
    if (bookingPage) bookingPage.classList.remove('active');
    document.body.style.overflow = '';
}

// Called from "All Services" back button in the booking page overlay
function goBackToStep1() {
    closeBookingPage();
    openBookingModal();
}

// Called from page service card "Book Now" buttons
function bookService(serviceName) {
    openBookingModal(serviceName);
}

if (bookingModal) {
    bookingModal.addEventListener('click', (e) => {
        if (e.target === bookingModal) closeBookingModal();
    });
}

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeBookingPage();
        closeBookingModal();
    }
});

// ─── Calendar Logic ───
const monthNames = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

function renderCalendar(month, year) {
    if (!calendarGrid) return;
    calendarGrid.innerHTML = "";
    currentMonthYear.textContent = `${monthNames[month]} ${year}`;

    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    // Empty slots for previous month
    for (let i = 0; i < firstDay; i++) {
        const emptySlot = document.createElement('div');
        calendarGrid.appendChild(emptySlot);
    }

    // Days numbers
    for (let i = 1; i <= daysInMonth; i++) {
        const dayEl = document.createElement('div');
        dayEl.classList.add('calendar-day');
        dayEl.textContent = i;

        const dateToCheck = new Date(year, month, i);

        // Disable past dates
        if (dateToCheck < today) {
            dayEl.classList.add('disabled');
        } else {
            dayEl.addEventListener('click', () => selectDate(dateToCheck, dayEl));
        }

        // Highlight today
        if (dateToCheck.getTime() === today.getTime()) {
            dayEl.classList.add('today');
        }

        // Highlight selected
        if (selectedDate && dateToCheck.toDateString() === selectedDate.toDateString()) {
            dayEl.classList.add('selected');
        }

        calendarGrid.appendChild(dayEl);
    }
}

if (prevMonthBtn) {
    prevMonthBtn.addEventListener('click', () => {
        currentMonth--;
        if (currentMonth < 0) {
            currentMonth = 11;
            currentYear--;
        }
        renderCalendar(currentMonth, currentYear);
    });
}

if (nextMonthBtn) {
    nextMonthBtn.addEventListener('click', () => {
        currentMonth++;
        if (currentMonth > 11) {
            currentMonth = 0;
            currentYear++;
        }
        renderCalendar(currentMonth, currentYear);
    });
}

function selectDate(date, dayEl) {
    // Remove previous selection
    document.querySelectorAll('.calendar-day.selected').forEach(el => el.classList.remove('selected'));

    selectedDate = date;
    dayEl.classList.add('selected');

    const dateString = date.toLocaleDateString('en-GB', { weekday: 'long', month: 'long', day: 'numeric' });
    if (selectedDateDisplay) selectedDateDisplay.textContent = dateString;
    if (summaryDate) summaryDate.textContent = date.toLocaleDateString('en-GB');

    // Reset time selection when date changes
    selectedTime = null;
    if (summaryTime) summaryTime.textContent = "—";

    renderTimeSlots();
}

// ─── Time Slot Logic ───
function renderTimeSlots() {
    timeSlotsGrid.innerHTML = "";

    const startHour = 10;
    const endHour = 20; // 8 PM

    for (let hour = startHour; hour < endHour; hour++) {
        createTimeSlot(hour, "00");
        createTimeSlot(hour, "30");
    }
}

function createTimeSlot(hour, minutes) {
    const period = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour > 12 ? hour - 12 : hour;
    const timeString = `${displayHour}:${minutes} ${period}`;

    const slotEl = document.createElement('div');
    slotEl.classList.add('time-slot');
    slotEl.textContent = timeString;

    slotEl.addEventListener('click', () => {
        document.querySelectorAll('.time-slot.selected').forEach(el => el.classList.remove('selected'));
        slotEl.classList.add('selected');
        selectedTime = timeString;
        if (summaryTime) summaryTime.textContent = timeString;
    });

    timeSlotsGrid.appendChild(slotEl);
}

// ─── Booking Actions ───
function highlightEmptyFields() {
    if (!selectedDate) {
        document.querySelector('.calendar-section').style.outline = "2px solid #C0392B";
    }
    if (selectedDate && !selectedTime) {
        document.querySelector('.time-section').style.outline = "2px solid #C0392B";
    }

    if (bookName && !bookName.value) {
        bookName.style.borderColor = '#C0392B';
    }

    setTimeout(() => {
        const cs = document.querySelector('.calendar-section');
        const ts = document.querySelector('.time-section');
        if (cs) cs.style.outline = "";
        if (ts) ts.style.outline = "";
        if (bookName) bookName.style.borderColor = "";
    }, 2000);
}

function bookViaWhatsApp() {
    const nameVal = bookName ? bookName.value : '';
    const serviceVal = selectedServiceName || (servicePick ? servicePick.value : '');

    if (!selectedDate || !selectedTime || !serviceVal || !nameVal) {
        highlightEmptyFields();
        return;
    }

    const formattedDate = selectedDate.toLocaleDateString('en-GB', {
        weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
    });

    const message = `Hi ${CONFIG.businessName}! 🌿
I would like to book a treatment:

🧖 *Treatment:* ${serviceVal}
📅 *Date:* ${formattedDate}
🕐 *Time:* ${selectedTime}
👤 *Name:* ${nameVal}
📞 *Phone:* ${bookPhone && bookPhone.value ? bookPhone.value : 'Not provided'}

Please confirm my booking. Thank you! 🙏`;

    const whatsappURL = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappURL, '_blank');
    closeBookingPage();
    closeBookingModal();
}

function bookViaEmail() {
    const nameVal = bookName ? bookName.value : '';
    const serviceVal = selectedServiceName || (servicePick ? servicePick.value : '');

    if (!selectedDate || !selectedTime || !serviceVal || !nameVal) {
        highlightEmptyFields();
        return;
    }

    const formattedDate = selectedDate.toLocaleDateString('en-GB', {
        weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
    });

    const subject = `Booking Request: ${serviceVal} — ${CONFIG.businessName}`;
    const body = `Dear ${CONFIG.businessName} Team,

I would like to book the following treatment:

Treatment: ${serviceVal}
Date: ${formattedDate}
Time: ${selectedTime}
Name: ${nameVal}
Phone: ${bookPhone && bookPhone.value ? bookPhone.value : 'Not provided'}

Please confirm my booking.

Thank you,
${nameVal}`;

    window.location.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    closeBookingPage();
    closeBookingModal();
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
