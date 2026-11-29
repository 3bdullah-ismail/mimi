/* ═══════════════════════════════════════════════════════
   A Little World For You ❤️
   كل سنة وإنتِ طيبة يا ميمي
   ═══════════════════════════════════════════════════════ */

// ─── DOM Elements ───
const starsContainer     = document.getElementById('starsContainer');
const heartsContainer    = document.getElementById('heartsContainer');

// 1. البداية
const hero               = document.getElementById('hero');
const startButton        = document.getElementById('startButton');

// 2. رسالة عيد الميلاد
const letterScreen       = document.getElementById('letterScreen');
const envelope           = document.getElementById('envelope');
const tapHint            = document.getElementById('tapHint');
const loveMessage        = document.getElementById('loveMessage');
const finalQuote         = document.getElementById('finalQuote');
const toFinaleBtn        = document.getElementById('toFinaleBtn');

// 4. النهاية
const confettiContainer  = document.getElementById('confettiContainer');
const finaleWish         = document.getElementById('finaleWish');
const blowCandleBtn      = document.getElementById('blowCandleBtn');
const candleBlown        = document.getElementById('candleBlown');
const candleFlame        = document.getElementById('candleFlame');
const candleSmoke        = document.getElementById('candleSmoke');
const replayBtn          = document.getElementById('replayBtn');


// ═══════════════════════════════════════════════════════
//  STARS & FLOATING HEARTS
// ═══════════════════════════════════════════════════════
function createStars() {
    const count = window.innerWidth < 600 ? 80 : 150;
    for (let i = 0; i < count; i++) {
        const star = document.createElement('div');
        star.classList.add('star');
        star.style.left = Math.random() * 100 + '%';
        star.style.top  = Math.random() * 100 + '%';
        star.style.setProperty('--duration', (3 + Math.random() * 5) + 's');
        star.style.setProperty('--max-opacity', (0.3 + Math.random() * 0.7));
        star.style.animationDelay = Math.random() * 5 + 's';
        const size = 1 + Math.random() * 2;
        star.style.width  = size + 'px';
        star.style.height = size + 'px';
        starsContainer.appendChild(star);
    }
}
createStars();

function createHeart() {
    const heart   = document.createElement('span');
    heart.classList.add('heart');
    const symbols = ['♥', '❤️', '💕', '✨'];
    heart.innerHTML = symbols[Math.floor(Math.random() * symbols.length)];
    heart.style.left              = Math.random() * 100 + 'vw';
    heart.style.fontSize          = (12 + Math.random() * 20) + 'px';
    heart.style.animationDuration = (6 + Math.random() * 6) + 's';
    heartsContainer.appendChild(heart);
    setTimeout(() => heart.remove(), 12000);
}
setInterval(createHeart, 500);


// ═══════════════════════════════════════════════════════
//  TRANSITION OVERLAY & NAVIGATION
// ═══════════════════════════════════════════════════════
const overlay = document.createElement('div');
overlay.classList.add('transition-overlay');
document.body.appendChild(overlay);

function fadeTransition(callback) {
    overlay.classList.add('active');
    setTimeout(() => {
        callback();
        setTimeout(() => {
            overlay.classList.remove('active');
        }, 300);
    }, 500);
}

function showStage(stageId) {
    fadeTransition(() => {
        hero.classList.add('hidden');
        letterScreen.classList.remove('active');
        document.querySelectorAll('.stage').forEach(s => s.classList.remove('active'));

        const target = document.getElementById(stageId);
        if (target) {
            target.classList.add('active');
            target.scrollTop = 0;
        }

        if (stageId === 'stageFinale') {
            launchConfetti();
        }
    });
}


// ═══════════════════════════════════════════════════════
//  1 → 2 : البداية إلى رسالة عيد الميلاد
// ═══════════════════════════════════════════════════════
startButton.addEventListener('click', () => {
    fadeTransition(() => {
        hero.classList.add('hidden');
        letterScreen.classList.add('active');
        window.scrollTo({ top: 0, behavior: 'instant' });
    });
});


// ═══════════════════════════════════════════════════════
//  2 → 3 : فتح الظرف والرسالة → النهاية الكبيرة
// ═══════════════════════════════════════════════════════
envelope.addEventListener('click', () => {
    envelope.classList.add('opened');
    tapHint.style.display = 'none';

    setTimeout(() => {
        loveMessage.classList.add('visible');
        loveMessage.scrollIntoView({ behavior: 'smooth', block: 'start' });

        setTimeout(() => {
            finalQuote.classList.add('visible');
        }, 4500);
    }, 1100);
});

toFinaleBtn.addEventListener('click', () => {
    showStage('stageFinale');
});


// ═══════════════════════════════════════════════════════
//  4 : النهاية الكبيرة (الكونفتي والشموع)
// ═══════════════════════════════════════════════════════
function launchConfetti() {
    const colors = ['#e74c3c', '#f39c12', '#2ecc71', '#3498db', '#9b59b6', '#e91e63', '#f3a5c8', '#ff6b81'];

    for (let i = 0; i < 100; i++) {
        setTimeout(() => {
            const piece = document.createElement('div');
            piece.classList.add('confetti-piece');
            piece.style.left              = Math.random() * 100 + 'vw';
            piece.style.background        = colors[Math.floor(Math.random() * colors.length)];
            piece.style.width             = (6 + Math.random() * 8) + 'px';
            piece.style.height            = (6 + Math.random() * 8) + 'px';
            piece.style.borderRadius      = Math.random() > 0.5 ? '50%' : '2px';
            piece.style.animationDuration = (2.5 + Math.random() * 3) + 's';
            confettiContainer.appendChild(piece);

            setTimeout(() => piece.remove(), 6000);
        }, i * 40);
    }
}

blowCandleBtn.addEventListener('click', () => {
    candleFlame.classList.add('blown-out');
    candleSmoke.classList.remove('hidden');

    setTimeout(() => {
        finaleWish.classList.add('hidden');
        candleBlown.classList.remove('hidden');
    }, 350);

    createFireworks();
    launchConfetti();
});

replayBtn.addEventListener('click', () => {
    fadeTransition(() => {
        // Reset finale
        candleBlown.classList.add('hidden');
        finaleWish.classList.remove('hidden');
        candleFlame.classList.remove('blown-out');
        candleSmoke.classList.add('hidden');

        // Reset envelope & message
        envelope.classList.remove('opened');
        tapHint.style.display = '';
        loveMessage.classList.remove('visible');
        finalQuote.classList.remove('visible');

        // Back to intro
        document.querySelectorAll('.stage').forEach(s => s.classList.remove('active'));
        letterScreen.classList.remove('active');
        hero.classList.remove('hidden');
    });
});

function createFireworks() {
    const colors = ['#f3a5c8', '#f39c12', '#e74c3c', '#2ecc71', '#9b59b6', '#3498db', '#ffd166'];
    const burstCount = 5;

    for (let b = 0; b < burstCount; b++) {
        setTimeout(() => {
            const originX = 15 + Math.random() * 70;
            const originY = 15 + Math.random() * 55;

            for (let i = 0; i < 24; i++) {
                const spark = document.createElement('div');
                spark.classList.add('firework-spark');
                const color = colors[Math.floor(Math.random() * colors.length)];
                spark.style.background = color;
                spark.style.color      = color;
                spark.style.left       = originX + 'vw';
                spark.style.top        = originY + 'vh';

                const angle = (Math.PI * 2 * i) / 24;
                const dist  = 60 + Math.random() * 90;
                spark.style.setProperty('--tx', Math.cos(angle) * dist + 'px');
                spark.style.setProperty('--ty', Math.sin(angle) * dist + 'px');
                spark.style.animationDelay = Math.random() * 0.15 + 's';

                confettiContainer.appendChild(spark);
                setTimeout(() => spark.remove(), 1800);
            }
        }, b * 280);
    }
}

console.log('❤️ A Little World For You — كل سنة وإنتِ طيبة يا ميمي');
