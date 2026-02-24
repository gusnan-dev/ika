// ========================================
// SCRIPT.JS - Website Personal Diah Pajarika
// ========================================

document.addEventListener('DOMContentLoaded', () => {

    // ==========================================
    // 1. NAVBAR SCROLL EFFECT
    // ==========================================
    const navbar = document.getElementById('navbar');
    const scrollTop = document.getElementById('scrollTop');

    window.addEventListener('scroll', () => {
        // Navbar background saat scroll
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Tombol scroll to top
        if (window.scrollY > 500) {
            scrollTop.classList.add('show');
        } else {
            scrollTop.classList.remove('show');
        }

        // Update active nav link
        updateActiveLink();
    });

    // Klik scroll to top
    scrollTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // ==========================================
    // 2. MOBILE MENU (Hamburger)
    // ==========================================
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');
    const navOverlay = document.getElementById('navOverlay');

    function toggleMenu() {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('open');
        navOverlay.classList.toggle('show');
        document.body.style.overflow = navLinks.classList.contains('open') ? 'hidden' : '';
    }

    function closeMenu() {
        hamburger.classList.remove('active');
        navLinks.classList.remove('open');
        navOverlay.classList.remove('show');
        document.body.style.overflow = '';
    }

    hamburger.addEventListener('click', toggleMenu);
    navOverlay.addEventListener('click', closeMenu);

    // Tutup menu saat klik link navigasi
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', closeMenu);
    });

    // ==========================================
    // 3. ACTIVE NAV LINK UPDATE
    // ==========================================
    function updateActiveLink() {
        const sections = document.querySelectorAll('section[id]');
        const navLinksAll = document.querySelectorAll('.nav-links a');
        let current = '';

        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120;
            if (window.scrollY >= sectionTop) {
                current = section.getAttribute('id');
            }
        });

        navLinksAll.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    }

    // ==========================================
    // 4. SCROLL REVEAL ANIMATION
    // ==========================================
    const revealElements = document.querySelectorAll('.reveal');

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // ==========================================
    // 5. SKILL LEVEL BAR ANIMATION
    // ==========================================
    const skillBars = document.querySelectorAll('.level-fill');

    const skillObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const level = entry.target.getAttribute('data-level');
                entry.target.style.width = level + '%';
            }
        });
    }, {
        threshold: 0.5
    });

    skillBars.forEach(bar => skillObserver.observe(bar));

    // ==========================================
    // 6. FLOATING HEARTS (Dekorasi)
    // ==========================================
    const heartsContainer = document.getElementById('floatingHearts');
    const heartEmojis = ['💕', '💖', '🌸', '💗', '✨', '🎀', '♡'];

    function createHeart() {
        const heart = document.createElement('span');
        heart.classList.add('floating-heart');
        heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
        heart.style.left = Math.random() * 100 + '%';
        heart.style.fontSize = (Math.random() * 1 + 0.8) + 'rem';
        heart.style.animationDuration = (Math.random() * 6 + 6) + 's';
        heart.style.animationDelay = Math.random() * 2 + 's';
        heartsContainer.appendChild(heart);

        // Hapus setelah animasi selesai
        setTimeout(() => {
            heart.remove();
        }, 14000);
    }

    // Buat heart setiap 2 detik
    setInterval(createHeart, 2000);

    // Buat beberapa hearts awal
    for (let i = 0; i < 5; i++) {
        setTimeout(createHeart, i * 400);
    }

    // ==========================================
    // 7. SPARKLE CURSOR TRAIL
    // ==========================================
    let sparkleThrottle = 0;

    document.addEventListener('mousemove', (e) => {
        const now = Date.now();
        if (now - sparkleThrottle < 80) return; // Batas frekuensi
        sparkleThrottle = now;

        const sparkle = document.createElement('div');
        sparkle.classList.add('sparkle');
        sparkle.style.left = e.clientX + 'px';
        sparkle.style.top = e.clientY + 'px';

        // Warna acak pink
        const colors = ['#f48fb1', '#f06292', '#ec407a', '#fce4ec', '#e91e63'];
        sparkle.style.background = colors[Math.floor(Math.random() * colors.length)];

        // Ukuran acak
        const size = Math.random() * 6 + 4;
        sparkle.style.width = size + 'px';
        sparkle.style.height = size + 'px';

        document.body.appendChild(sparkle);

        setTimeout(() => sparkle.remove(), 800);
    });

    // ==========================================
    // 8. TYPING EFFECT pada hero subtitle
    // ==========================================
    const taglineEl = document.querySelector('.hero-text .tagline');
    if (taglineEl) {
        const originalHTML = taglineEl.innerHTML;
        // Tampilkan langsung tanpa typing effect yang mengganggu
        // Hanya tambahkan efek fade-in
        taglineEl.style.opacity = '0';
        taglineEl.style.transform = 'translateY(10px)';
        taglineEl.style.transition = 'opacity 1s ease, transform 1s ease';

        setTimeout(() => {
            taglineEl.style.opacity = '1';
            taglineEl.style.transform = 'translateY(0)';
        }, 500);
    }

    // ==========================================
    // 9. TILT EFFECT pada cards (opsional)
    // ==========================================
    const tiltCards = document.querySelectorAll('.skill-card, .project-card');

    tiltCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = (y - centerY) / 20;
            const rotateY = (centerX - x) / 20;

            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
        });
    });

    // ==========================================
    // 10. SMOOTH SCROLL untuk semua anchor links
    // ==========================================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

});
