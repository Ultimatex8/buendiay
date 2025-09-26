window.addEventListener('load', function() {
    const canvas = document.getElementById('sunriseCanvas');
    if (!canvas) {
        console.error('Canvas element not found!');
        return;
    }
    const ctx = canvas.getContext('2d');
    let startTime = null;

    // Hearts animation
    const hearts = [];
    const numHearts = 50;

    function initHearts() {
        // Make sure canvas is sized before creating hearts
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        hearts.length = 0; // Clear existing hearts
        for (let i = 0; i < numHearts; i++) {
            hearts.push({
                x: Math.random() * canvas.width,
                y: Math.random() * canvas.height,
                size: Math.random() * 20 + 10,
                speed: Math.random() * 2 + 1,
                opacity: Math.random() * 0.5 + 0.3
            });
        }
    }

    function drawHearts() {
        ctx.fillStyle = `rgba(255, 105, 180, 1)`; // Hot pink
        for (let i = 0; i < hearts.length; i++) {
            const heart = hearts[i];
            ctx.globalAlpha = heart.opacity;
            ctx.font = `${heart.size}px Arial`;
            ctx.fillText('♥', heart.x, heart.y);

            // Update position
            heart.y += heart.speed;

            // Reset heart when it goes off screen
            if (heart.y > canvas.height + heart.size) {
                heart.y = -heart.size;
                heart.x = Math.random() * canvas.width;
            }
        }
        ctx.globalAlpha = 1; // Reset global alpha
    }

    function draw(time) {
        if (!startTime) {
            startTime = time;
            initHearts(); // Initialize hearts on the first frame
        }
        const elapsedTime = time - startTime;

        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        // Animate the gradient based on elapsed time
        const speed = 0.0001;
        const progress = (Math.sin(elapsedTime * speed) + 1) / 2;

        const gradient = ctx.createLinearGradient(0, canvas.height, 0, 0);
        const colorStops = {
            sky_deep: `rgb(${30 + progress * 50}, ${144 - progress * 100}, 255)`,
            sky_light: `rgb(${135 + progress * 120}, ${206 - progress * 50}, 235)`,
            sun_yellow: `rgb(250, ${210 - progress * 100}, 44)`,
            sun_orange: `rgb(248, ${161 - progress * 120}, 69)`,
            horizon: `rgb(${74 - progress * 50}, ${74 - progress * 50}, 74)`,
            ground: `rgb(${32 - progress * 20}, ${32 - progress * 20}, 32)`
        };
        gradient.addColorStop(1, colorStops.sky_deep);
        gradient.addColorStop(0.8, colorStops.sky_light);
        gradient.addColorStop(0.6, colorStops.sun_yellow);
        gradient.addColorStop(0.4, colorStops.sun_orange);
        gradient.addColorStop(0.2, colorStops.horizon);
        gradient.addColorStop(0, colorStops.ground);
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Draw hearts (behind the sun)
        drawHearts();

        // Sun
        const sunRadius = 50;
        const sunY = (canvas.height + sunRadius * 2) - ( (canvas.height + sunRadius * 4) * progress) ;
        const sunX = canvas.width / 2;
        const sunColor = `rgb(255, ${255 - 50 * progress}, 0)`;
        ctx.beginPath();
        ctx.arc(sunX, sunY, sunRadius, 0, 2 * Math.PI);
        ctx.fillStyle = sunColor;
        ctx.shadowColor = 'white';
        ctx.shadowBlur = 20;
        ctx.fill();
        ctx.shadowBlur = 0;

        requestAnimationFrame(draw);
    }

    window.addEventListener('resize', initHearts); // Re-initialize hearts on resize

    // Initial draw and animation start
    requestAnimationFrame(draw);

    const dateTimeContainer = document.getElementById('datetime-container');
    function updateDateTime() {
        const now = new Date();
        const options = { day: 'numeric', month: 'long', year: 'numeric' };
        const date = now.toLocaleDateString('es-ES', options);
        const time = now.toLocaleTimeString('es-ES');
        dateTimeContainer.innerHTML = `<div>${date}</div><div>${time}</div>`;
    }
    updateDateTime();
    setInterval(updateDateTime, 1000);
});