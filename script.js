// 🌊 Home page "Dive In" + Jellyfish scroll
document.getElementById('diveButton')?.addEventListener('click', () => {
  window.scrollTo({ top: window.innerHeight, behavior: 'smooth' });
});

document.querySelectorAll('.jellyfish').forEach(j => {
  j.addEventListener('click', () => {
    const target = document.querySelector(j.dataset.target);
    target.scrollIntoView({ behavior: 'smooth' });
  });
});


// 🫧 Floating bubbles (only if bubble container exists)
const container = document.querySelector('.bubble-container');

if (container) {
  function createBubble() {
    const bubble = document.createElement('div');
    bubble.classList.add('bubble');

    const size = Math.random() * 40 + 10; // random size
    bubble.style.width = `${size}px`;
    bubble.style.height = `${size}px`;
    bubble.style.left = `${Math.random() * 100}%`;
    const duration = Math.random() * 5 + 5; // 5–10s
    bubble.style.animationDuration = `${duration}s`;
    const drift = Math.random() * 40 - 20;
    bubble.style.transform = `translateX(${drift}px)`;
    container.appendChild(bubble);

    setTimeout(() => bubble.remove(), duration * 1000);
  }

  setInterval(createBubble, 400);
}

