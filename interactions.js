// Love button burst effect

const loveBtn = document.getElementById('loveBtn');
const loveBtnLabel = loveBtn.querySelector('.heart-btn__label');

// Small SVGs for burst
const BURST_SVGS = [
  `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path fill="#d84878" d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>`,
  `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path fill="#e87898" d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>`,
  `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path fill="#c2185b" d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>`,
  `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path fill="#f8b4c8" d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>`,
  `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path fill="#ffd54f" d="M12 2l2.2 6.8h7.1l-5.7 4.1 2.2 6.8-5.8-4.2-5.8 4.2 2.2-6.8L2.7 8.8h7.1z"/></svg>`,
  `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path fill="#ffb74d" d="M12 2l2.2 6.8h7.1l-5.7 4.1 2.2 6.8-5.8-4.2-5.8 4.2 2.2-6.8L2.7 8.8h7.1z"/></svg>`
];
const BURST_COUNT = 14;

loveBtn.addEventListener('click', sendLove);

function sendLove() {
  triggerHeartBurst();
  animateButton();
}

// Spawns a burst of SVG shapes radiating from the button
function triggerHeartBurst() {
  const rect = loveBtn.getBoundingClientRect();
  const cx   = rect.left + rect.width  / 2;
  const cy   = rect.top  + rect.height / 2;

  const container = document.createElement('div');
  container.className    = 'hearts-burst';
  container.style.left   = cx + 'px';
  container.style.top    = cy + 'px';
  document.body.appendChild(container);

  for (let i = 0; i < BURST_COUNT; i++) {
    const node = document.createElement('span');
    node.className = 'burst-heart';
    node.innerHTML = BURST_SVGS[Math.floor(Math.random() * BURST_SVGS.length)];

    const angle = (Math.PI * 2 / BURST_COUNT) * i;
    const dist  = 150 + Math.random() * 130;
    const tx    = Math.cos(angle) * dist;
    const ty    = Math.sin(angle) * dist - 70;

    node.style.setProperty('--tx', `translate(${tx}px, ${ty}px)`);
    node.style.animationDelay = (Math.random() * 0.2) + 's';

    container.appendChild(node);
  }

  setTimeout(() => container.remove(), 2800);
}

// Temporarily changes the button label and colour
function animateButton() {
  loveBtnLabel.textContent = 'Love sent! ^.^';
  loveBtn.style.background = 'linear-gradient(135deg, #f48fb1 0%, #f8bcd4 100%)';

  setTimeout(() => {
    loveBtnLabel.textContent = 'Click for a surprise!! ^.^';
    loveBtn.style.background = '';
  }, 3500);
}
