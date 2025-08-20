// === Отправка заявки в WhatsApp ===
function sendQuote(e) {
  e.preventDefault();
  const name = document.getElementById('name')?.value.trim() || '';
  const item = document.getElementById('item')?.value.trim() || '';
  const comment = document.getElementById('comment')?.value.trim() || '';
  if (!name || !item) return alert('Пожалуйста, заполните имя и товар.');

  const base = 'https://wa.me/77057980317?text=';
  const msg = `Здравствуйте! Меня зовут ${name}. Хочу рассчитать заказ: ${item}. ${comment ? 'Комментарий: ' + comment : ''}`;
  const url = base + encodeURIComponent(msg);
  window.open(url, '_blank');
  return false;
}

// === Обновление года в футере ===
document.addEventListener('DOMContentLoaded', () => {
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
});

// === HERO SLIDER (автопереключение) ===
document.addEventListener('DOMContentLoaded', () => {
  const slider = document.querySelector('.hero-art .slider');
  if (!slider) return;

  const slides = slider.querySelectorAll('.slide');
  if (!slides.length) return;

  let current = 0;
  const showSlide = (index) => {
    slides.forEach((slide, i) => slide.classList.toggle('active', i === index));
  };

  showSlide(current);

  setInterval(() => {
    current = (current + 1) % slides.length;
    showSlide(current);
  }, 3000);
});
