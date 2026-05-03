// Обратный отсчёт
const weddingDate = new Date("2025-09-14T00:00:00").getTime();

function updateCountdown() {
  const now = new Date().getTime();
  const diff = weddingDate - now;

  if (diff <= 0) {
    // Останавливаем таймер и показываем нули
    clearInterval(timer);
    document.getElementById("days").textContent = "00";
    document.getElementById("hours").textContent = "00";
    document.getElementById("minutes").textContent = "00";
    document.getElementById("seconds").textContent = "00";
    return;
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((diff % (1000 * 60)) / 1000);

  document.getElementById("days").textContent = String(days).padStart(2, "0");
  document.getElementById("hours").textContent = String(hours).padStart(2, "0");
  document.getElementById("minutes").textContent = String(minutes).padStart(2, "0");
  document.getElementById("seconds").textContent = String(seconds).padStart(2, "0");
}

const timer = setInterval(updateCountdown, 1000);
updateCountdown();

// Плавное появление при скролле
const animatedEls = document.querySelectorAll('.fade-in');
function showOnScroll() {
  animatedEls.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 100) {
      el.classList.add('show');
    }
  });
}
window.addEventListener('scroll', showOnScroll);
window.addEventListener('load', showOnScroll);

// Кнопка включения/выключения музыки
// Кнопка включения/выключения музыки
const audio = document.getElementById('wedding-music');
const soundBtn = document.getElementById('sound-toggle');
let isPlaying = false;

// Попытка автозапуска при загрузке страницы
window.addEventListener('load', () => {
  audio.play().then(() => {
    isPlaying = true;
    soundBtn.textContent = "🔊";
  }).catch((e) => {
    console.log("Автовоспроизведение заблокировано:", e);
    isPlaying = false;
    soundBtn.textContent = "🔇";
  });
});

// Переключение звука по кнопке
soundBtn.addEventListener('click', () => {
  if (isPlaying) {
    audio.pause();
    soundBtn.textContent = "🔇";
  } else {
    audio.play().catch(e => console.log("Ошибка воспроизведения:", e));
    soundBtn.textContent = "🔊";
  }
  isPlaying = !isPlaying;
});

// Показ/скрытие кнопки при скролле
let lastScroll = window.scrollY;

window.addEventListener('scroll', () => {
  const currentScroll = window.scrollY;

  if (currentScroll > lastScroll) {
    // Скролл вниз — скрываем
    soundBtn.classList.add('hidden');
  } else if (currentScroll < lastScroll) {
    // Скролл вверх — показываем
    soundBtn.classList.remove('hidden');
  }

  lastScroll = currentScroll;
});

