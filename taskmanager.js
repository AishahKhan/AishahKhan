// Underwater particles, matching the User Integration Guide's theme.
(() => {
    const canvas = document.getElementById('particles');
    const ctx = canvas?.getContext('2d');
    if (!ctx) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    let width, height, particles = [], frame;
    const random = (min, max) => min + Math.random() * (max - min);
    function resize() {
        width = window.innerWidth; height = window.innerHeight;
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        particles = Array.from({ length: width < 768 ? 35 : 70 }, () => ({
            x: random(0, width), y: random(0, height), r: random(.6, 1.8),
            angle: random(0, Math.PI * 2), speed: random(.05, .25)
        }));
    }
    function draw() {
        ctx.clearRect(0, 0, width, height);
        for (const p of particles) {
            p.angle += .003;
            p.x = (p.x + Math.cos(p.angle) * p.speed + width) % width;
            p.y = (p.y + Math.sin(p.angle) * p.speed * .6 + height) % height;
            ctx.beginPath();
            ctx.fillStyle = `rgba(180, 245, 255, ${.3 + .6 * Math.abs(Math.sin(p.angle))})`;
            ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
            ctx.fill();
        }
        frame = requestAnimationFrame(draw);
    }
    function start() {
        cancelAnimationFrame(frame);
        resize();
        if (!reduced.matches) draw();
    }
    window.addEventListener('resize', start);
    reduced.addEventListener('change', start);
    start();
})();
