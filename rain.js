window.initMatrixRain = function() {
    const canvas = document.getElementById('matrix-canvas');
    const ctx = canvas.getContext('2d');

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const phrases = [
        "I love you so much patiyo",
        "you are my everything",
        "forever"
    ];

    const drops = [];
    const maxDrops = 120;

    for (let i = 0; i < maxDrops; i++) {
        drops.push(createDrop());
    }

    function createDrop() {
        // Z represents depth. Higher Z is further away.
        const z = Math.random() * 5 + 1; // 1 to 6
        return {
            x: (Math.random() - 0.5) * canvas.width * 3, // Spread wider in 3D space
            y: (Math.random() - 1) * canvas.height * 2, // Start high up
            z: z,
            text: phrases[Math.floor(Math.random() * phrases.length)],
            speed: (Math.random() * 4 + 2) // Base fall speed
        };
    }

    function draw() {
        // Semi-transparent black for the trail effect
        ctx.fillStyle = 'rgba(5, 0, 5, 0.2)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        const centerX = canvas.width / 2;
        const centerY = canvas.height / 2;
        const fov = 350; // Field of view for 3D perspective

        // Sort by Z so background items are drawn first
        drops.sort((a, b) => b.z - a.z);

        for (let i = 0; i < drops.length; i++) {
            const drop = drops[i];

            // 3D to 2D projection
            const scale = fov / (fov + drop.z * 100);
            const x2d = drop.x * scale + centerX;
            const y2d = drop.y * scale + centerY;

            const fontSize = Math.max(10, 35 * scale);
            const opacity = Math.min(1, scale * 1.5);

            ctx.font = `${fontSize}px 'Fira Code', monospace`;
            ctx.fillStyle = `rgba(255, 102, 178, ${opacity})`;
            ctx.textAlign = 'center';

            // Draw the phrase vertically
            let currentY = y2d;
            for(let j = 0; j < drop.text.length; j++) {
                ctx.fillText(drop.text[j], x2d, currentY);
                currentY += fontSize;
            }

            // Move the drop downwards
            drop.y += drop.speed;
            
            // Move forward in Z to give the "moving through a hall" effect
            drop.z -= 0.015;

            // Reset drop if it passes the camera (Z <= 0) or goes out of view
            if (drop.z <= 0.1 || y2d > canvas.height + 200) {
                drops[i] = createDrop();
            }
        }

        requestAnimationFrame(draw);
    }

    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    });

    draw();
};
