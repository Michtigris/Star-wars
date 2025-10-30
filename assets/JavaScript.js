document.addEventListener('DOMContentLoaded', () => {
  const audio = document.getElementById('musique-fond');
  const btn   = document.getElementById('button');

  function updateBtn(){
    if (audio.paused) {
      btn.textContent = 'Play';
      btn.classList.add('is-paused');
      btn.classList.remove('is-playing');
    } else {
      btn.textContent = 'Pause';
      btn.classList.add('is-playing');
      btn.classList.remove('is-paused');
    }
  }

  function toggleMusic(e){
    e.preventDefault();
    if (audio.paused) {
      audio.play().then(updateBtn).catch(console.warn);
    } else {
      audio.pause();
      updateBtn();
    }
  }

  // État initial OFF
  audio.pause();
  audio.currentTime = 0;
  updateBtn();

  // Écoutes
  btn.addEventListener('click', toggleMusic);
  audio.addEventListener('play',  updateBtn);
  audio.addEventListener('pause', updateBtn);
  audio.addEventListener('ended', updateBtn);
});

const quote = document.getElementById('vador-quote');
const vador = document.getElementById('vador-line');

quote.addEventListener('mouseenter', () => {
  vador.currentTime = 0;  // repart du début
  vador.play().catch(() => {}); // évite une erreur si bloqué
});

quote.addEventListener('mouseleave', () => {
  vador.pause();
  vador.currentTime = 0;  // stop net
});