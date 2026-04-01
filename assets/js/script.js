const App = {
    init() {
        this.initParticles();
        this.initNavbar();
        this.initMobileMenu();
        this.initScrollAnimations();
        this.initFAQ();
        this.initModal();
        this.initStats();
        this.initSmoothScroll();
        this.initCopyIP();
        this.updateServerStatus();
    },

    initParticles() {
        if (typeof particlesJS !== 'undefined') {
            particlesJS('particles-js', {
                particles: {
                    number: { value: 65, density: { enable: true, value_area: 850 } },
                    color: { value: '#547bff' },
                    shape: { type: 'circle' },
                    opacity: { value: 0.28, random: true },
                    size: { value: 3.2, random: true },
                    line_linked: {
                        enable: true,
                        distance: 155,
                        color: '#547bff',
                        opacity: 0.14,
                        width: 1
                    },
                    move: {
                        enable: true,
                        speed: 2.2,
                        direction: 'none',
                        random: true,
                        straight: false,
                        out_mode: 'out',
                        bounce: false
                    }
                },
                interactivity: {
                    detect_on: 'canvas',
                    events: {
                        onhover: { enable: true, mode: 'grab' },
                        onclick: { enable: true, mode: 'push' },
                        resize: true
                    },
                    modes: {
                        grab: { distance: 145, line_linked: { opacity: 0.42 } },
                        push: { particles_nb: 4 }
                    }
                },
                retina_detect: true
            });
        }
    },

    initNavbar() {
        const navbar = document.getElementById('navbar');
        let lastScroll = 0;
        window.addEventListener('scroll', () => {
            const currentScroll = window.pageYOffset;
            if (currentScroll > 100) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
            if (currentScroll > lastScroll && currentScroll > 200) {
                navbar.style.transform = 'translateY(-100%)';
            } else {
                navbar.style.transform = 'translateY(0)';
            }
            lastScroll = currentScroll;
        }, { passive: true });
    },

    initMobileMenu() {
        const btn = document.getElementById('mobile-menu-btn');
        const menu = document.getElementById('nav-menu');
        const icon = btn?.querySelector('i');
        btn?.addEventListener('click', () => {
            menu?.classList.toggle('active');
            icon?.classList.toggle('fa-bars');
            icon?.classList.toggle('fa-times');
        });
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                menu?.classList.remove('active');
                icon?.classList.add('fa-bars');
                icon?.classList.remove('fa-times');
            });
        });
    },

    initScrollAnimations() {
        const observer = new IntersectionObserver(
            entries => entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                }
            }),
            { threshold: 0.12, rootMargin: '0px 0px -55px 0px' }
        );
        document.querySelectorAll('.reveal, .animate-fade-in, .animate-fade-in-up').forEach(el => {
            observer.observe(el);
        });
    },

    initFAQ() {
        document.querySelectorAll('.faq-question').forEach(btn => {
            btn.addEventListener('click', () => {
                const item = btn.parentElement;
                const isActive = item.classList.contains('active');
                document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('active'));
                if (!isActive) {
                    item.classList.add('active');
                }
            });
        });
    },

    initModal() {
        const modal = document.getElementById('login-modal');
        const openBtn = document.getElementById('login-btn');
        const closeBtn = document.getElementById('modal-close');
        openBtn?.addEventListener('click', e => {
            e.preventDefault();
            modal?.classList.add('active');
        });
        closeBtn?.addEventListener('click', () => {
            modal?.classList.remove('active');
        });
        modal?.addEventListener('click', e => {
            if (e.target === modal) {
                modal.classList.remove('active');
            }
        });
        document.addEventListener('keydown', e => {
            if (e.key === 'Escape') {
                modal?.classList.remove('active');
            }
        });
    },

    initStats() {
        const animateCount = (el, target, duration = 2100) => {
            const start = 0;
            const increment = target / (duration / 16);
            let current = start;
            const step = () => {
                current += increment;
                if (current < target) {
                    el.textContent = Math.floor(current).toLocaleString('ru-RU');
                    requestAnimationFrame(step);
                } else {
                    el.textContent = target.toLocaleString('ru-RU');
                }
            };
            step();
        };
        const observer = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    document.querySelectorAll('.stat-number').forEach(el => {
                        const target = parseFloat(el.dataset.count);
                        animateCount(el, target);
                    });
                    observer.disconnect();
                }
            });
        }, { threshold: 0.55 });
        observer.observe(document.querySelector('.hero-stats'));
    },

    initSmoothScroll() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                const href = this.getAttribute('href');
                if (href !== '#' && href.length > 1) {
                    e.preventDefault();
                    const target = document.querySelector(href);
                    if (target) {
                        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }
                }
            });
        });
    },

    initCopyIP() {
        const btn = document.getElementById('copy-ip-btn');
        btn?.addEventListener('click', () => {
            navigator.clipboard.writeText('185.123.45.67:27015').then(() => {
                showToast('success', 'IP скопирован в буфер обмена!');
            }).catch(() => {
                showToast('error', 'Не удалось скопировать');
            });
        });
    },

    updateServerStatus() {
        setInterval(() => {
            const playerCount = document.querySelector('.player-count');
            if (playerCount) {
                const base = 24;
                const variation = Math.floor(Math.random() * 5) - 2;
                const count = Math.max(0, Math.min(64, base + variation));
                playerCount.innerHTML = `${count}<span class="separator">/</span>64`;
            }
        }, 30000);
    }
};

function showToast(type, message) {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    const icons = {
        success: 'fa-check-circle',
        error: 'fa-exclamation-circle',
        warning: 'fa-exclamation-triangle',
        info: 'fa-info-circle'
    };
    toast.innerHTML = `
        <i class="fas ${icons[type]} toast-icon"></i>
        <span class="toast-message">${message}</span>
        <button class="toast-close" onclick="this.parentElement.remove()">
            <i class="fas fa-times"></i>
        </button>
    `;
    container?.appendChild(toast);
    setTimeout(() => {
        if (toast.parentElement) {
            toast.style.animation = 'slideIn 0.3s ease reverse';
            setTimeout(() => toast.remove(), 300);
        }
    }, 5000);
}

function copyServerIP(ip) {
    navigator.clipboard.writeText(ip).then(() => {
        showToast('success', `IP ${ip} скопирован!`);
    }).catch(() => {
        showToast('error', 'Не удалось скопировать IP');
    });
}

document.addEventListener('DOMContentLoaded', () => App.init());