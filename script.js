/* ==========================================================================
   ROYAL DENTAL CLINIC - INTERACTIVE JAVASCRIPT ENGINE (2026)
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

    // --- 1. INITIALIZE AOS ANIMATIONS ---
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 800,
            easing: 'ease-in-out',
            once: true,
            offset: 100
        });
    }

    // --- 2. LOADER REMOVAL ---
    const loader = document.getElementById('loader');
    if (loader) {
        window.addEventListener('load', () => {
            setTimeout(() => {
                loader.style.opacity = '0';
                loader.style.visibility = 'hidden';
            }, 600);
        });
    }

    // --- 3. CUSTOM CURSOR (DESKTOP) ---
    const cursor = document.getElementById('cursor');
    const follower = document.getElementById('cursor-follower');
    
    if (window.innerWidth > 992 && cursor && follower) {
        document.addEventListener('mousemove', (e) => {
            cursor.style.left = `${e.clientX}px`;
            cursor.style.top = `${e.clientY}px`;
            
            follower.style.left = `${e.clientX}px`;
            follower.style.top = `${e.clientY}px`;
        });

        document.querySelectorAll('a, button, input').forEach(el => {
            el.addEventListener('mouseenter', () => {
                follower.style.transform = 'translate(-50%, -50%) scale(1.8)';
                follower.style.borderColor = 'var(--accent-purple)';
            });
            el.addEventListener('mouseleave', () => {
                follower.style.transform = 'translate(-50%, -50%) scale(1)';
                follower.style.borderColor = 'var(--accent-blue)';
            });
        });
    }

    // --- 4. HEADER SCROLL & PROGRESS BAR ---
    const header = document.getElementById('header');
    const progressBar = document.getElementById('scroll-progress');
    const backToTopBtn = document.getElementById('backToTop');

    window.addEventListener('scroll', () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = (scrollTop / docHeight) * 100;

        if (progressBar) progressBar.style.width = `${scrollPercent}%`;

        if (scrollTop > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        if (scrollTop > 400) {
            backToTopBtn?.classList.add('active');
        } else {
            backToTopBtn?.classList.remove('active');
        }
    });

    backToTopBtn?.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // --- 5. MOBILE MENU TOGGLE ---
    const mobileToggle = document.getElementById('mobile-toggle');
    const navMenu = document.getElementById('nav-menu');

    mobileToggle?.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        const icon = mobileToggle.querySelector('i');
        if (navMenu.classList.contains('active')) {
            icon.className = 'fa-solid fa-xmark';
        } else {
            icon.className = 'fa-solid fa-bars';
        }
    });

    // --- 6. DARK / LIGHT THEME TOGGLE ---
    const themeToggleBtn = document.getElementById('theme-toggle');
    themeToggleBtn?.addEventListener('click', () => {
        document.documentElement.classList.toggle('dark');
        document.documentElement.classList.toggle('light');
        const icon = themeToggleBtn.querySelector('i');
        if (document.documentElement.classList.contains('light')) {
            icon.className = 'fa-solid fa-sun';
        } else {
            icon.className = 'fa-solid fa-moon';
        }
    });

    // --- 7. ANIMATED COUNTERS ---
    const statNumbers = document.querySelectorAll('.stat-number');
    let animated = false;

    const startCounters = () => {
        statNumbers.forEach(counter => {
            const target = +counter.getAttribute('data-target');
            const duration = 2000;
            const step = target / (duration / 16);

            let current = 0;
            const updateCounter = () => {
                current += step;
                if (current < target) {
                    counter.innerText = Math.ceil(current).toLocaleString('fa-IR');
                    requestAnimationFrame(updateCounter);
                } else {
                    counter.innerText = target.toLocaleString('fa-IR') + '+';
                }
            };
            updateCounter();
        });
    };

    window.addEventListener('scroll', () => {
        const statsSection = document.querySelector('.stats-section');
        if (statsSection) {
            const sectionPos = statsSection.getBoundingClientRect().top;
            const screenPos = window.innerHeight / 1.3;
            if (sectionPos < screenPos && !animated) {
                animated = true;
                startCounters();
            }
        }
    });

    // --- 8. BEFORE / AFTER IMAGE SLIDER ---
    const baSliders = document.querySelectorAll('.ba-slider');
    baSliders.forEach(slider => {
        const range = slider.querySelector('.ba-range-slider');
        const beforeWrapper = slider.querySelector('.ba-before-wrapper');
        const handle = slider.querySelector('.ba-handle');

        range.addEventListener('input', (e) => {
            const sliderValue = e.target.value;
            beforeWrapper.style.width = `${sliderValue}%`;
            handle.style.left = `${sliderValue}%`;
        });
    });

    // --- 9. APPOINTMENT MULTI-STEP FORM ENGINE ---
    const steps = document.querySelectorAll('.form-step');
    const stepIndicators = document.querySelectorAll('.step-item');
    const nextBtns = document.querySelectorAll('.next-step');
    const prevBtns = document.querySelectorAll('.prev-step');
    const apptForm = document.getElementById('appointment-form');

    let currentStep = 0;

    const updateStep = (stepIndex) => {
        steps.forEach((s, idx) => {
            s.classList.toggle('active', idx === stepIndex);
        });
        stepIndicators.forEach((ind, idx) => {
            ind.classList.toggle('active', idx <= stepIndex);
        });
    };

    nextBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            if (currentStep < steps.length - 1) {
                currentStep++;
                updateStep(currentStep);
            }
        });
    });

    prevBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            if (currentStep > 0) {
                currentStep--;
                updateStep(currentStep);
            }
        });
    });

    apptForm?.addEventListener('submit', (e) => {
        e.preventDefault();
        showToast('نوبت شما با موفقیت ثبت شد. به‌زودی جهت تأیید تماس می‌گیریم.');
        apptForm.reset();
        currentStep = 0;
        updateStep(currentStep);
    });

    // --- 10. FAQ ACCORDION ---
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const header = item.querySelector('.faq-header');
        header.addEventListener('click', () => {
            const isOpen = item.classList.contains('active');
            faqItems.forEach(i => i.classList.remove('active'));
            if (!isOpen) item.classList.add('active');
        });
    });

    // --- 11. SWIPER TESTIMONIALS ---
    if (typeof Swiper !== 'undefined') {
        new Swiper('.testimonial-swiper', {
            slidesPerView: 1,
            spaceBetween: 30,
            loop: true,
            autoplay: { delay: 4000 },
            pagination: { el: '.swiper-pagination', clickable: true },
            breakpoints: {
                768: { slidesPerView: 2 }
            }
        });
    }

    // --- 12. ADMIN DASHBOARD MODAL ENGINE ---
    const adminBtn = document.getElementById('admin-btn');
    const adminModal = document.getElementById('adminModal');
    const adminClose = document.getElementById('adminClose');

    adminBtn?.addEventListener('click', () => {
        adminModal?.classList.add('active');
    });

    adminClose?.addEventListener('click', () => {
        adminModal?.classList.remove('active');
    });

    // --- 13. TOAST NOTIFICATION SYSTEM ---
    function showToast(message) {
        const container = document.getElementById('toast-container');
        if (!container) return;

        const toast = document.createElement('div');
        toast.className = 'toast-msg glass-card';
        toast.innerHTML = `<i class="fa-solid fa-circle-check text-accent"></i> <span>${message}</span>`;
        
        container.appendChild(toast);

        setTimeout(() => {
            toast.classList.add('fade-out');
            setTimeout(() => toast.remove(), 400);
        }, 3000);
    }
});
