// Falling petals & butterflies

const scene = document.getElementById('scene');

// Petal colours
const PETAL_COLORS = [
  '#ffb3c6', '#ffc8dd', '#ffd6a5',
  '#caffbf', '#bde0fe', '#ffc6ff', '#fdffb6'
];

// SVG templates for butterfly varieties
const BUTTERFLY_SVGS = [
  `<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="8"  cy="14" rx="8"   ry="6"   fill="#f9c7d4" opacity="0.85"/>
    <ellipse cx="24" cy="14" rx="8"   ry="6"   fill="#f9c7d4" opacity="0.85"/>
    <ellipse cx="9"  cy="20" rx="5"   ry="4"   fill="#f7a8c0" opacity="0.75"/>
    <ellipse cx="23" cy="20" rx="5"   ry="4"   fill="#f7a8c0" opacity="0.75"/>
    <line x1="16" y1="10" x2="16" y2="24" stroke="#c97090" stroke-width="1.5"/>
    <ellipse cx="14" cy="9" rx="1.5" ry="3" fill="#c97090" transform="rotate(-20 14 9)"/>
    <ellipse cx="18" cy="9" rx="1.5" ry="3" fill="#c97090" transform="rotate(20 18 9)"/>
  </svg>`,

  `<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="8"  cy="14" rx="7"   ry="5"   fill="#c8e6c9" opacity="0.85"/>
    <ellipse cx="24" cy="14" rx="7"   ry="5"   fill="#c8e6c9" opacity="0.85"/>
    <ellipse cx="9"  cy="20" rx="4.5" ry="3.5" fill="#a5d6a7" opacity="0.75"/>
    <ellipse cx="23" cy="20" rx="4.5" ry="3.5" fill="#a5d6a7" opacity="0.75"/>
    <line x1="16" y1="10" x2="16" y2="24" stroke="#5a9e6a" stroke-width="1.5"/>
    <ellipse cx="14" cy="9" rx="1.5" ry="3" fill="#5a9e6a" transform="rotate(-20 14 9)"/>
    <ellipse cx="18" cy="9" rx="1.5" ry="3" fill="#5a9e6a" transform="rotate(20 18 9)"/>
  </svg>`
];

// Creates a single falling petal and removes it after its animation
function createPetal() {
  const el = document.createElement('div');
  el.className = 'petal';

  const size = 8 + Math.random() * 10;
  el.style.left             = Math.random() * 100 + 'vw';
  el.style.top              = '-20px';
  el.style.width            = size + 'px';
  el.style.height           = (size * 1.5) + 'px';
  el.style.background       = PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)];
  el.style.animationDuration = (6 + Math.random() * 8) + 's';
  el.style.animationDelay   = (Math.random() * 2) + 's';
  el.style.transform        = `rotate(${Math.random() * 360}deg)`;

  scene.appendChild(el);
  setTimeout(() => el.remove(), 16000);
}

// Creates a butterfly that floats around a random position
function createButterfly() {
  const el = document.createElement('div');
  el.className = 'butterfly';

  const svg = BUTTERFLY_SVGS[Math.floor(Math.random() * BUTTERFLY_SVGS.length)];
  el.innerHTML = svg;

  const size = 24 + Math.random() * 16;
  el.style.left              = (Math.random() * 80 + 5) + 'vw';
  el.style.top               = (Math.random() * 70 + 5) + 'vh';
  el.style.width             = size + 'px';
  el.style.height            = size + 'px';
  el.style.opacity           = (0.7 + Math.random() * 0.3).toString();
  el.style.animationDuration = (8 + Math.random() * 10) + 's';
  el.style.animationDelay    = (Math.random() * 5) + 's';

  scene.appendChild(el);
}

// Spawn initial butterflies
for (let i = 0; i < 5; i++) createButterfly();

// Continuously spawn petals
setInterval(createPetal, 600);
