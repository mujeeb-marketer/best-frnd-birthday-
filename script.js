/* Step navigation */
const panels = Array.from(document.querySelectorAll('.experience-panel'));
let currentStep = panels.findIndex(panel => panel.classList.contains('is-active'));
const stepButtons = document.querySelectorAll('[data-step-cta]');

const setStep = index => {
  panels.forEach((panel, idx) => panel.classList.toggle('is-active', idx === index));
  currentStep = index;
};

stepButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    if (btn.hasAttribute('data-awaits-gift') && btn.disabled) return;
    const nextIndex = Math.min(currentStep + 1, panels.length - 1);
    setStep(nextIndex);
  });
});

/* Floating hearts in background */
const heartsContainer = document.querySelector('[data-hearts]');
if (heartsContainer) {
  const makeHeart = () => {
    const heart = document.createElement('span');
    heart.className = 'heart';
    heart.style.left = `${Math.random() * 100}%`;
    heart.style.animationDuration = `${6 + Math.random() * 6}s`;
    heart.style.fontSize = `${16 + Math.random() * 20}px`;
    heart.textContent = '❤';
    heartsContainer.appendChild(heart);
    setTimeout(() => heart.remove(), 12000);
  };
  Array.from({ length: 6 }).forEach(makeHeart);
  setInterval(makeHeart, 1400);
}

/* Rose petal background */
const petalField = document.querySelector('[data-petal-field]');
if (petalField) {
  const spawnPetal = () => {
    const petal = document.createElement('span');
    petal.className = 'petal';
    petal.style.left = `${Math.random() * 100}%`;
    petal.style.animationDuration = `${6 + Math.random() * 6}s`;
    petal.style.animationDelay = `${Math.random() * 2}s`;
    petal.style.opacity = `${0.5 + Math.random() * 0.4}`;
    petalField.appendChild(petal);
    setTimeout(() => petal.remove(), 12000);
  };
  Array.from({ length: 18 }).forEach(spawnPetal);
  setInterval(spawnPetal, 800);
}

/* Tap hearts anywhere */
const tapLayer = document.querySelector('[data-tap-heart-layer]');
if (tapLayer) {
  document.addEventListener('pointerdown', evt => {
    const heart = document.createElement('span');
    heart.className = 'tap-heart';
    heart.textContent = '❤';
    heart.style.left = `${evt.clientX}px`;
    heart.style.top = `${evt.clientY}px`;
    tapLayer.appendChild(heart);
    setTimeout(() => heart.remove(), 1200);
  });
}

/* Gift + kiss rain */
const gift = document.querySelector('[data-gift]');
const giftCTA = document.querySelector('[data-awaits-gift]');
const kissLayer = document.querySelector('[data-kiss-layer]');
let kissInterval = null;
let giftOpened = false;

const spawnKiss = () => {
  if (!kissLayer) return;
  const kiss = document.createElement('span');
  kiss.className = 'kiss';
  kiss.textContent = Math.random() > 0.5 ? '💋' : '😘';
  kiss.style.left = `${Math.random() * 100}%`;
  kiss.style.animationDuration = `${2.5 + Math.random()}s`;
  kissLayer.appendChild(kiss);
  setTimeout(() => kiss.remove(), 3200);
};

const startKissRain = () => {
  if (kissInterval) return;
  let drops = 0;
  kissInterval = setInterval(() => {
    spawnKiss();
    drops += 1;
    if (drops > 30) {
      clearInterval(kissInterval);
      kissInterval = null;
    }
  }, 140);
};

if (gift) {
  gift.addEventListener('click', () => {
    if (giftOpened) return;
    giftOpened = true;
    gift.classList.add('open');
    startKissRain();
    if (giftCTA) giftCTA.disabled = false;
  });
}

/* Replay button */
const replayBtn = document.querySelector('[data-replay]');
if (replayBtn) {
  replayBtn.addEventListener('click', () => {
    setStep(0);
    if (gift) gift.classList.remove('open');
    if (giftCTA) giftCTA.disabled = true;
    giftOpened = false;
  });
}

/* Audio controls */
const audio = document.getElementById('bg-audio');
const audioButtons = document.querySelectorAll('[data-audio-btn]');
if (audio && audioButtons.length) {
  const setState = playing => {
    audioButtons.forEach(btn => {
      btn.textContent = playing ? 'Pause music' : 'Play music';
      btn.classList.toggle('playing', playing);
    });
  };
  const toggleAudio = () => {
    if (audio.paused) {
      audio
        .play()
        .then(() => setState(true))
        .catch(() => setState(false));
    } else {
      audio.pause();
      setState(false);
    }
  };
  audioButtons.forEach(btn => btn.addEventListener('click', toggleAudio));
}