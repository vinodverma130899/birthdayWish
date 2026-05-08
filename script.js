// ---- Preloader ----
window.addEventListener('load', () => {
    setTimeout(() => {
        document.getElementById('preloader').classList.add('hidden');
        launchConfetti();
    }, 2500);
});

// ---- Sparkle Canvas ----
const canvas = document.getElementById('sparkleCanvas');
const ctx = canvas.getContext('2d');
let sparkles = [];
function resizeCanvas() { canvas.width = innerWidth; canvas.height = innerHeight; }
resizeCanvas(); window.addEventListener('resize', resizeCanvas);

class Sparkle {
    constructor() { this.reset(); }
    reset() {
        this.x = Math.random() * canvas.width; this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2.5 + 0.5; this.opacity = Math.random();
        this.fadeSpeed = Math.random() * 0.02 + 0.005; this.growing = Math.random() > 0.5;
        this.color = ['#ffd700','#ff6b9d','#e1bee7','#fff'][Math.floor(Math.random()*4)];
    }
    update() {
        this.growing ? (this.opacity += this.fadeSpeed, this.opacity >= 1 && (this.growing = false))
                     : (this.opacity -= this.fadeSpeed, this.opacity <= 0 && this.reset());
    }
    draw() {
        ctx.save(); ctx.globalAlpha = this.opacity; ctx.fillStyle = this.color;
        ctx.shadowBlur = 10; ctx.shadowColor = this.color;
        ctx.beginPath(); ctx.arc(this.x, this.y, this.size, 0, Math.PI*2); ctx.fill();
        ctx.restore();
    }
}
for (let i=0; i<80; i++) sparkles.push(new Sparkle());
(function animateSparkles() {
    ctx.clearRect(0,0,canvas.width,canvas.height);
    sparkles.forEach(s => { s.update(); s.draw(); });
    requestAnimationFrame(animateSparkles);
})();

// ---- Falling Rose Petals ----
const petalsContainer = document.getElementById('petalsContainer');
function createPetal() {
    const p = document.createElement('div'); p.className = 'petal';
    p.style.left = Math.random()*100 + '%';
    p.style.animationDuration = (Math.random()*6 + 6) + 's';
    p.style.animationDelay = Math.random()*3 + 's';
    p.style.opacity = Math.random()*0.4 + 0.2;
    const hue = [340,350,330,0,10][Math.floor(Math.random()*5)];
    p.style.background = `hsl(${hue}, 80%, 65%)`;
    p.style.width = (Math.random()*10+10) + 'px';
    p.style.height = p.style.width;
    p.style.transform = `rotate(${Math.random()*360}deg)`;
    petalsContainer.appendChild(p);
    setTimeout(() => p.remove(), 15000);
}
for (let i=0; i<8; i++) setTimeout(createPetal, i*400);
setInterval(createPetal, 1500);

// ---- Floating Emojis ----
const emojis = ['💖','🌹','✨','💕','🎈','🎀','💗','🌸','⭐','🦋','💝','🎊'];
const floatC = document.getElementById('floatingElements');
function createFloat() {
    const e = document.createElement('div'); e.className = 'floating-item';
    e.textContent = emojis[Math.floor(Math.random()*emojis.length)];
    e.style.left = Math.random()*100+'%';
    e.style.fontSize = (Math.random()*1.5+1)+'rem';
    e.style.animationDuration = (Math.random()*8+8)+'s';
    floatC.appendChild(e);
    setTimeout(() => e.remove(), 18000);
}
for (let i=0; i<8; i++) setTimeout(createFloat, i*600);
setInterval(createFloat, 2500);

// ---- Scroll Observer ----
const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
        if (e.isIntersecting) {
            const d = e.target.dataset.delay || 0;
            setTimeout(() => e.target.classList.add('visible'), d);
        }
    });
}, { threshold: 0.2, rootMargin: '0px 0px -50px 0px' });
document.querySelectorAll('.wish-card,.special-message').forEach(el => observer.observe(el));

// ---- Photo Gallery ----
const slides = document.querySelectorAll('.gallery-slide');
const dotsC = document.getElementById('galleryDots');
const counterEl = document.getElementById('galleryCounter');
let cur = 0, autoPlay = null;
const total = slides.length;

for (let i=0; i<total; i++) {
    const d = document.createElement('button'); d.className = 'gallery-dot'+(i===0?' active':'');
    d.addEventListener('click', () => goTo(i)); dotsC.appendChild(d);
}
const dots = document.querySelectorAll('.gallery-dot');

function goTo(n) {
    slides[cur].classList.remove('active'); dots[cur].classList.remove('active');
    cur = (n + total) % total;
    slides[cur].classList.add('active'); dots[cur].classList.add('active');
    counterEl.textContent = `${cur+1} / ${total}`;
}
const next = () => goTo(cur+1), prev = () => goTo(cur-1);
const resetAP = () => { clearInterval(autoPlay); autoPlay = setInterval(next, 3500); };
document.getElementById('galleryNext').addEventListener('click', () => { next(); resetAP(); });
document.getElementById('galleryPrev').addEventListener('click', () => { prev(); resetAP(); });
autoPlay = setInterval(next, 3500);

document.addEventListener('keydown', e => {
    if (e.key==='ArrowRight') { next(); resetAP(); }
    if (e.key==='ArrowLeft') { prev(); resetAP(); }
});
let tX = 0;
const tw = document.querySelector('.gallery-track-wrapper');
tw.addEventListener('touchstart', e => { tX = e.changedTouches[0].screenX; }, {passive:true});
tw.addEventListener('touchend', e => {
    const d = tX - e.changedTouches[0].screenX;
    if (Math.abs(d)>50) { d>0 ? next() : prev(); resetAP(); }
}, {passive:true});

// ---- Envelope / Love Letter ----
const envelope = document.getElementById('envelope');
const letter = document.getElementById('letter');
const letterBody = document.getElementById('letterBody');
let envelopeOpened = false;

const letterText = "On this beautiful day, I want you to know how incredibly special you are. Your smile can brighten the darkest days, your laughter is the sweetest melody, and your love makes everything worth it. May this birthday mark the beginning of an amazing new chapter filled with love, adventure, and all the things that make your heart sing. 🎶";

envelope.addEventListener('click', () => {
    if (envelopeOpened) return;
    envelopeOpened = true;
    envelope.classList.add('opened');
    setTimeout(() => {
        letter.classList.add('show');
        typeWriter(letterBody, letterText, 0);
    }, 600);
});

function typeWriter(el, text, i) {
    if (i < text.length) {
        el.textContent += text.charAt(i);
        setTimeout(() => typeWriter(el, text, i+1), 25);
    }
}

// ---- Cake ----
const cakeC = document.getElementById('cakeContainer');
const glow = document.getElementById('candleGlow');
const blown = document.getElementById('blownText');
let cakeBlown = false;
cakeC.addEventListener('click', () => {
    if (cakeBlown) return; cakeBlown = true;
    glow.classList.add('blown'); blown.classList.add('show');
    createFireworks(); launchConfetti();
    setTimeout(() => { cakeBlown=false; glow.classList.remove('blown'); blown.classList.remove('show'); }, 5000);
});

function createFireworks() {
    const colors = ['#ffd700','#ff6b9d','#e91e63','#9c27b0','#e1bee7','#ff4081','#ffeb3b'];
    for (let i=0; i<40; i++) {
        const p = document.createElement('div'); p.className = 'firework-particle';
        const a = (Math.PI*2*i)/40, dist = Math.random()*150+80;
        p.style.setProperty('--tx', Math.cos(a)*dist+'px');
        p.style.setProperty('--ty', Math.sin(a)*dist+'px');
        p.style.backgroundColor = colors[Math.floor(Math.random()*colors.length)];
        p.style.left = '50%'; p.style.top = '40%';
        const s = Math.random()*6+4+'px'; p.style.width=s; p.style.height=s;
        cakeC.appendChild(p); setTimeout(() => p.remove(), 1200);
    }
}

function launchConfetti() {
    const colors = ['#ff6b9d','#ffd700','#e91e63','#9c27b0','#e1bee7','#ff4081','#ffeb3b','#4fc3f7'];
    for (let i=0; i<60; i++) {
        setTimeout(() => {
            const c = document.createElement('div'); c.className = 'confetti-piece';
            c.style.left = Math.random()*100+'vw';
            c.style.backgroundColor = colors[Math.floor(Math.random()*colors.length)];
            c.style.width = Math.random()*10+6+'px'; c.style.height = Math.random()*10+6+'px';
            c.style.borderRadius = Math.random()>.5 ? '50%' : '2px';
            c.style.animationDuration = Math.random()*2+2+'s';
            document.body.appendChild(c); setTimeout(() => c.remove(), 5000);
        }, i*30);
    }
}

// ---- Counter Animation ----
const statObserver = new IntersectionObserver((entries) => {
    entries.forEach(e => {
        if (e.isIntersecting) {
            const el = e.target;
            const target = +el.dataset.target;
            let count = 0;
            const step = Math.ceil(target / 60);
            const timer = setInterval(() => {
                count += step;
                if (count >= target) { count = target; clearInterval(timer); }
                el.textContent = count.toLocaleString();
            }, 30);
            statObserver.unobserve(el);
        }
    });
}, { threshold: 0.5 });
document.querySelectorAll('.stat-number').forEach(el => statObserver.observe(el));

// ---- Music ----
const musicBtn = document.getElementById('musicToggle');
const music = document.getElementById('bgMusic');
let playing = false;
musicBtn.addEventListener('click', () => {
    playing ? (music.pause(), musicBtn.textContent='🎵', musicBtn.classList.remove('playing'))
            : (music.volume=0.3, music.play().catch(()=>{}), musicBtn.textContent='🔊', musicBtn.classList.add('playing'));
    playing = !playing;
});

// ---- Mouse Trail ----
document.addEventListener('mousemove', e => {
    if (Math.random() > 0.85) {
        const t = document.createElement('div');
        Object.assign(t.style, {
            position:'fixed', left:e.clientX+'px', top:e.clientY+'px',
            width:'6px', height:'6px', borderRadius:'50%',
            background:['#ffd700','#ff6b9d','#e1bee7'][Math.floor(Math.random()*3)],
            pointerEvents:'none', zIndex:'9998', transition:'all .8s ease-out'
        });
        document.body.appendChild(t);
        requestAnimationFrame(() => {
            t.style.opacity = '0';
            t.style.transform = `translate(${(Math.random()-.5)*30}px,${-Math.random()*40}px) scale(0)`;
        });
        setTimeout(() => t.remove(), 900);
    }
});

// ---- Parallax ----
window.addEventListener('scroll', () => {
    const s = window.pageYOffset;
    const h = document.querySelector('.hero-section');
    if (h) { h.style.transform = `translateY(${s*0.3}px)`; h.style.opacity = Math.max(0,1-s/600); }
});
