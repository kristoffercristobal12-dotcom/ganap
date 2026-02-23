// ===== HERO REVEAL =====
window.addEventListener('load', () => {
    document.querySelectorAll('.hero .reveal').forEach((el, i) => {
        setTimeout(() => el.classList.add('visible'), 200 + i * 200);
    });
});

// ===== SCROLL ANIMATIONS =====
const scrollItems = document.querySelectorAll(
    '.card, .event-item, .tl-item, .prog-block, .prep-item, .section-title, .section-label'
);

scrollItems.forEach(el => el.classList.add('scroll-anim'));

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
            setTimeout(() => entry.target.classList.add('visible'), 80 * [...scrollItems].indexOf(entry.target) % 5 * 40);
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.12 });

scrollItems.forEach(el => observer.observe(el));

// ===== FLOATING PETALS CANVAS =====
const canvas = document.getElementById('petals');
const ctx = canvas.getContext('2d');

let W = window.innerWidth;
let H = window.innerHeight;

canvas.width = W;
canvas.height = H;

window.addEventListener('resize', () => {
    W = window.innerWidth;
    H = window.innerHeight;
    canvas.width = W;
    canvas.height = H;
});

const PETAL_COLORS = [
    'rgba(109,190,143,0.25)',
    'rgba(232,184,75,0.2)',
    'rgba(255,220,130,0.18)',
    'rgba(109,190,143,0.15)',
    'rgba(245,216,142,0.22)',
];

class Petal {
    constructor() {
        this.reset(true);
    }

    reset(init = false) {
        this.x = Math.random() * W;
        this.y = init ? Math.random() * H : -30;
        this.size = 6 + Math.random() * 12;
        this.speedY = 0.4 + Math.random() * 0.8;
        this.speedX = (Math.random() - 0.5) * 0.6;
        this.rotation = Math.random() * Math.PI * 2;
        this.rotSpeed = (Math.random() - 0.5) * 0.04;
        this.color = PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)];
        this.sway = Math.random() * Math.PI * 2;
        this.swaySpeed = 0.01 + Math.random() * 0.02;
    }

    update() {
        this.y += this.speedY;
        this.sway += this.swaySpeed;
        this.x += Math.sin(this.sway) * 0.8 + this.speedX;
        this.rotation += this.rotSpeed;
        if (this.y > H + 30) this.reset();
    }

    draw() {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.rotation);
        ctx.fillStyle = this.color;
        ctx.beginPath();
        // Petal shape
        ctx.ellipse(0, 0, this.size * 0.4, this.size, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
    }
}

const petals = Array.from({ length: 40 }, () => new Petal());

function animatePetals() {
    ctx.clearRect(0, 0, W, H);
    petals.forEach(p => { p.update(); p.draw(); });
    requestAnimationFrame(animatePetals);
}

animatePetals();

// ===== CARD TILT EFFECT (desktop only) =====
const isTouchDevice = () => window.matchMedia('(hover: none)').matches;

if (!isTouchDevice()) {
    document.querySelectorAll('.card').forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width - 0.5;
            const y = (e.clientY - rect.top) / rect.height - 0.5;
            card.style.transform = `translateY(-8px) rotateX(${-y * 10}deg) rotateY(${x * 10}deg)`;
        });
        card.addEventListener('mouseleave', () => {
            card.style.transform = '';
        });
    });
}

// ===== SMOOTH ACTIVE HIGHLIGHT for Timeline =====
const tlItems = document.querySelectorAll('.tl-item');
tlItems.forEach((item, i) => {
    setTimeout(() => {
        item.style.transition = 'opacity 0.5s';
    }, i * 100);
});

// ===== FOOTER CONFETTI on scroll =====
let confettiFired = false;
const footer = document.querySelector('footer');
const footerObserver = new IntersectionObserver((entries) => {
    if (entries[0].isIntersecting && !confettiFired) {
        confettiFired = true;
        launchConfetti();
    }
});
footerObserver.observe(footer);

function launchConfetti() {
    const confettiColors = ['#e8b84b', '#6dbe8f', '#fff', '#f5d88e', '#2d7a4f'];
    for (let i = 0; i < 60; i++) {
        const el = document.createElement('div');
        el.style.cssText = `
      position: fixed;
      width: ${6 + Math.random() * 8}px;
      height: ${6 + Math.random() * 8}px;
      background: ${confettiColors[Math.floor(Math.random() * confettiColors.length)]};
      left: ${Math.random() * 100}vw;
      top: -20px;
      border-radius: ${Math.random() > 0.5 ? '50%' : '2px'};
      z-index: 9999;
      pointer-events: none;
      animation: confettiFall ${1.5 + Math.random() * 2}s ease-in forwards;
      animation-delay: ${Math.random() * 0.8}s;
    `;
        document.body.appendChild(el);
        setTimeout(() => el.remove(), 3500);
    }
}

// Inject confetti keyframe
const style = document.createElement('style');
style.textContent = `
  @keyframes confettiFall {
    0% { transform: translateY(0) rotate(0deg); opacity: 1; }
    100% { transform: translateY(110vh) rotate(${Math.random() * 720}deg); opacity: 0; }
  }
`;
document.head.appendChild(style);