document.addEventListener('DOMContentLoaded', () => {
    // --- Boot Sequence Logic ---
    const bootTextContainer = document.getElementById('boot-text');
    const skipBtn = document.getElementById('skip-btn');
    
    const bootLines = [
        "Initializing system kernel...",
        "Loading memory modules [OK]",
        "Mounting secure storage [OK]",
        "Decrypting loving memories...",
        "Bypassing firewall protocols...",
        "Accessing core databanks...",
        "Connection established.",
        "Welcome, Patiyo. System is ready."
    ];

    let lineIndex = 0;
    
    function typeLine() {
        if (lineIndex < bootLines.length) {
            const p = document.createElement('p');
            bootTextContainer.appendChild(p);
            
            let charIndex = 0;
            const line = bootLines[lineIndex];
            
            function typeChar() {
                if (charIndex < line.length) {
                    p.textContent += line.charAt(charIndex);
                    charIndex++;
                    setTimeout(typeChar, 20); // typing speed
                } else {
                    lineIndex++;
                    setTimeout(typeLine, 400); // delay between lines
                }
            }
            typeChar();
        } else {
            // Boot finished
            setTimeout(() => {
                skipBtn.classList.add('show');
            }, 500);
        }
    }

    // Start boot sequence
    setTimeout(typeLine, 800);

    // --- Screen Transitions ---
    const bootScreen = document.getElementById('boot-screen');
    const letterScreen = document.getElementById('letter-screen');
    const noteScreen = document.getElementById('note-screen');
    const galleryScreen = document.getElementById('gallery-screen');
    const countdownScreen = document.getElementById('countdown-screen');
    const rainScreen = document.getElementById('rain-screen');

    const nextToNoteBtn = document.getElementById('next-to-note');
    const goToShootBtn = document.getElementById('go-to-shoot');
    const backFromShootBtn = document.getElementById('back-from-shoot');
    const nextToCountdownBtn = document.getElementById('next-to-countdown');
    const nextToRainBtn = document.getElementById('next-to-final');

    function switchScreen(from, to, callback) {
        from.classList.remove('active');
        setTimeout(() => {
            to.classList.add('active');
            if (callback) callback();
        }, 1500); // Wait for fade out (matches css transition)
    }

    skipBtn.addEventListener('click', () => {
        switchScreen(bootScreen, letterScreen, () => {
            // Show canvas and start rain on letter screen
            const canvas = document.getElementById('matrix-canvas');
            canvas.style.display = 'block';
            if (window.initMatrixRain) {
                window.initMatrixRain();
            }
        });
    });

    nextToNoteBtn.addEventListener('click', () => {
        switchScreen(letterScreen, noteScreen);
    });

    goToShootBtn.addEventListener('click', () => {
        switchScreen(noteScreen, galleryScreen);
    });

    backFromShootBtn.addEventListener('click', () => {
        switchScreen(galleryScreen, noteScreen);
    });

    nextToCountdownBtn.addEventListener('click', () => {
        switchScreen(noteScreen, countdownScreen);
    });

    nextToRainBtn.addEventListener('click', () => {
        switchScreen(countdownScreen, rainScreen);
    });

    // --- Countdown Logic ---
    const startDate = new Date('2025-04-23T00:00:00').getTime();
    
    function updateCountdown() {
        const now = new Date().getTime();
        const difference = now - startDate;
        
        const years = Math.floor(difference / (1000 * 60 * 60 * 24 * 365.25));
        const days = Math.floor((difference % (1000 * 60 * 60 * 24 * 365.25)) / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((difference % (1000 * 60)) / 1000);
        
        document.getElementById('cd-years').textContent = years;
        document.getElementById('cd-days').textContent = days;
        document.getElementById('cd-hours').textContent = hours;
        document.getElementById('cd-minutes').textContent = minutes;
        document.getElementById('cd-seconds').textContent = seconds;
    }
    
    setInterval(updateCountdown, 1000);
    updateCountdown();
});
