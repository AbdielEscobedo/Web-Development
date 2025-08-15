const pads = document.querySelectorAll('.drum-pad');
const display = document.getElementById('display');

function playSound(pad) {
  const audio = pad.querySelector('audio');
  if (!audio) return;
  audio.currentTime = 0;
  audio.play();

  // Efecto visual: agregar clase 'active' temporal
  pad.classList.add('active');
  setTimeout(() => pad.classList.remove('active'), 200); // Duración más visible

  display.innerText = `Reproduciendo: ${pad.id}`;
}

// Click en pad
pads.forEach(pad => {
  pad.addEventListener('click', () => playSound(pad));
});

// Teclas del teclado
document.addEventListener('keydown', (e) => {
  const key = e.key.toUpperCase();
  const pad = Array.from(pads).find(p => p.id === key);
  if (pad) {
    playSound(pad);
  }
});
