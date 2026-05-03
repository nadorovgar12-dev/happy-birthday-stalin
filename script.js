// ============================================
// script.js – Stalin's Birthday Surprise Machine
// ============================================

(function() {
    'use strict';

    // ---------- DOM ELEMENT REFERENCES ----------
    const giftBox = document.getElementById('gift-box');
    const surpriseExplosion = document.getElementById('surprise-explosion');
    const giftsGallery = document.getElementById('gifts-gallery');
    const cakeSection = document.getElementById('cake-section');
    const guestbookSection = document.getElementById('guestbook-section');
    const controlsSection = document.getElementById('controls-section');
    const confettiContainer = document.getElementById('confetti-container');
    const mustacheRainContainer = document.getElementById('mustache-rain');
    const blowCandlesBtn = document.getElementById('blow-candles-btn');
    const cakeMessage = document.getElementById('cake-message');
    const candlesStatus = document.getElementById('candles-status');
    const candleElements = document.querySelectorAll('.candle');
    const btnMoreConfetti = document.getElementById('btn-more-confetti');
    const btnMustacheStorm = document.getElementById('btn-mustache-storm');
    const btnRedAlert = document.getElementById('btn-red-alert');
    const btnReset = document.getElementById('btn-reset');
    const toastContainer = document.getElementById('toast-container');
    const easterEggKitty = document.getElementById('easter-egg-kitty');
    const footerDisclaimer = document.getElementById('footer-disclaimer');
    
    // Gift box state
    let giftOpened = false;
    // Blow candles state
    let candlesLit = true;

    // ---------- UTILITY FUNCTIONS ----------
    function showToast(message, duration = 2500) {
        const toast = document.createElement('div');
        toast.className = 'toast-message';
        toast.textContent = message;
        toastContainer.appendChild(toast);
        // Trigger reflow for animation
        void toast.offsetWidth;
        toast.classList.add('show');
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => toast.remove(), 500);
        }, duration);
    }

    // Generate random integer between min and max
    function randomInt(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }

    // ---------- CONFETTI ENGINE ----------
    function spawnConfetti(count = 70) {
        for (let i = 0; i < count; i++) {
            const confetti = document.createElement('div');
            confetti.className = 'confetti-piece';
            // Random horizontal position (0% to 100%)
            confetti.style.left = randomInt(0, 100) + '%';
            // Random delay for natural spread
            confetti.style.animationDelay = randomInt(0, 800) + 'ms';
            // Random color (classic Soviet palette: gold, red, yellow, white)
            const colors = ['#FFD700', '#CC0000', '#FF4500', '#FFFFFF', '#FFDAB9', '#B22222'];
            confetti.style.backgroundColor = colors[randomInt(0, colors.length - 1)];
            // Random size variation
            confetti.style.width = randomInt(6, 12) + 'px';
            confetti.style.height = randomInt(6, 16) + 'px';
            confettiContainer.appendChild(confetti);
            // Remove after animation ends (CSS animation duration ~2.5s)
            setTimeout(() => {
                if (confetti.parentNode) confetti.remove();
            }, 3000);
        }
    }

    // ---------- MUSTACHE RAIN ENGINE ----------
    function spawnMustacheRain(count = 40) {
        for (let i = 0; i < count; i++) {
            const mustache = document.createElement('div');
            mustache.className = 'mustache-drop';
            mustache.textContent = '🧔'; // The glorious mustache
            mustache.style.left = randomInt(0, 100) + '%';
            mustache.style.animationDelay = randomInt(0, 1200) + 'ms';
            mustache.style.fontSize = randomInt(20, 45) + 'px';
            mustacheRainContainer.appendChild(mustache);
            // Remove after animation (CSS duration ~3s)
            setTimeout(() => {
                if (mustache.parentNode) mustache.remove();
            }, 3500);
        }
    }

    // ---------- SCREEN SHAKE (RED ALERT) ----------
    function triggerRedAlert() {
        document.body.classList.add('red-alert-shake');
        document.body.style.backgroundColor = '#1a0000'; // Deep ominous red
        showToast('🚨 RED ALERT! ENEMIES OF THE STATE DETECTED! 🚨', 3000);
        setTimeout(() => {
            document.body.classList.remove('red-alert-shake');
            document.body.style.backgroundColor = ''; // Reset to CSS default
        }, 1500);
    }

    // ---------- OPEN THE GIFT (MAIN SURPRISE) ----------
    function openGift() {
        if (giftOpened) return;
        giftOpened = true;

        // Change gift box appearance
        giftBox.classList.add('gift-box-opened');
        giftBox.classList.remove('gift-box-closed');
        
        // Show surprise explosion instantly
        surpriseExplosion.classList.remove('hidden');
        // Trigger confetti & mustache burst
        spawnConfetti(100);
        spawnMustacheRain(35);
        showToast('🎉 СЮРПРИЗ! The Party salutes you, Comrade Stalin! 🎉', 3000);

        // After a brief dramatic moment, reveal the hidden sections
        setTimeout(() => {
            // Hide explosion (optional, but we keep it visible as decoration)
            // Actually we keep it visible, just reveal rest
            giftsGallery.classList.remove('hidden');
            cakeSection.classList.remove('hidden');
            guestbookSection.classList.remove('hidden');
            controlsSection.classList.remove('hidden');
            
            // Add a little entrance effect: scroll to gifts or just noticeable
            window.scrollTo({ top: giftsGallery.offsetTop - 40, behavior: 'smooth' });
        }, 1800);
    }

    // ---------- BLOW OUT CANDLES ----------
    function blowCandles() {
        if (!candlesLit) return;
        candlesLit = false;

        // Extinguish each candle: change emoji to wind and add blown class
        candleElements.forEach((candle, index) => {
            candle.textContent = '💨';
            candle.classList.add('blown-out');
            // Add a tiny smoke effect via inline style (can be overridden by CSS)
            candle.style.transform = 'scale(1.2)';
            setTimeout(() => {
                candle.style.transform = '';
            }, 300);
        });

        // Update status text and show cake message
        candlesStatus.textContent = 'Candles extinguished! The Soviet Union celebrates!';
        cakeMessage.classList.remove('hidden');
        
        showToast('🎂 The candles bow to your authority! 🎂', 2500);
        
        // Change button text
        blowCandlesBtn.textContent = '🔄 RE-LIGHT CANDLES? 🔄';
        blowCandlesBtn.setAttribute('data-relight', 'true');
    }

    function relightCandles() {
        candlesLit = true;
        candleElements.forEach(candle => {
            candle.textContent = '🕯️';
            candle.classList.remove('blown-out');
        });
        candlesStatus.textContent = '78 candles lit! (We lost count after the purges…)';
        cakeMessage.classList.add('hidden');
        blowCandlesBtn.textContent = '💨 BLOW OUT CANDLES 💨';
        blowCandlesBtn.removeAttribute('data-relight');
        showToast('🔥 The flames return! Long live the eternal flame!', 2000);
    }

    // ---------- EASTER EGG: POLITBURO CAT ----------
    function revealPolitburoCat() {
        easterEggKitty.style.display = 'block';
        easterEggKitty.classList.add('cat-surprise');
        showToast('🐱 You discovered the Politburo Cat! Extra rations for you.', 2500);
        setTimeout(() => {
            easterEggKitty.classList.remove('cat-surprise');
            easterEggKitty.style.display = 'none';
        }, 4000);
    }

    // ---------- EVENT LISTENERS ----------
    // Gift box click
    giftBox.addEventListener('click', openGift);

    // Candle blowing (toggle logic)
    blowCandlesBtn.addEventListener('click', () => {
        if (blowCandlesBtn.getAttribute('data-relight') === 'true') {
            relightCandles();
        } else {
            blowCandles();
        }
    });

    // More confetti button
    btnMoreConfetti.addEventListener('click', () => {
        spawnConfetti(120);
        showToast('🎊 THE PARTY DOUBLES THE CELEBRATION! 🎊', 2000);
    });

    // Mustache storm button
    btnMustacheStorm.addEventListener('click', () => {
        spawnMustacheRain(80);
        showToast('🧔 MUSTACHE STORM INCOMING! 🧔', 2000);
    });

    // Red Alert button
    btnRedAlert.addEventListener('click', triggerRedAlert);

    // Reset button (reloads the page to restart the surprise)
    btnReset.addEventListener('click', () => {
        showToast('🔄 Resetting the timeline... (not historically accurate)', 1500);
        setTimeout(() => {
            window.location.reload();
        }, 600);
    });

    // Easter egg: click on the small disclaimer text
    footerDisclaimer.addEventListener('click', revealPolitburoCat);

    // Optional: double-click on the top secret stamp also triggers surprise? 
    // For fun, we can do that.
    const topSecretStamp = document.getElementById('top-secret-stamp');
    topSecretStamp.addEventListener('dblclick', () => {
        spawnConfetti(50);
        showToast('🔴 Top Secret documents leaked! 🔴', 2000);
    });

    // --------------------------------------------------
    // INITIAL SETUP: A tiny pre-surprise confetti on load
    // --------------------------------------------------
    window.addEventListener('load', () => {
        // Small welcoming confetti burst after 0.5s
        setTimeout(() => {
            spawnConfetti(30);
        }, 400);
        // Show a welcoming toast
        setTimeout(() => {
            showToast('⚒️ Welcome to the Stalin Birthday Surprise! Click the gift. ⚒️', 3500);
        }, 1000);
    });

    // Additional fun: clicking on mustache icon in header spawns a couple mustaches
    const mustacheIcon = document.getElementById('mustache-icon');
    mustacheIcon.addEventListener('click', () => {
        spawnMustacheRain(15);
        showToast('🎩 The mustache approves!', 1500);
    });

})();
