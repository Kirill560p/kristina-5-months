function nextSlide(slideNumber) {
  // Убираем активный класс у всех слайдов
  document.querySelectorAll('.slide').forEach(slide => {
    slide.classList.remove('active');
  });
  
  // Показываем нужный слайд
  document.getElementById('slide' + slideNumber).classList.add('active');
}

function sayNo() {
  const messages = ["Не сегодня 😘", "Попробуй еще раз!", "Ой, кнопка сломалась?", "Ну пожалуйстааа"];
  const randomMessage = messages[Math.floor(Math.random() * messages.length)];
  
  const msgElement = document.getElementById('noMessage');
  msgElement.innerText = randomMessage;
  
  // Можно добавить шутку: кнопка "Нет" убегает от курсора, 
  // но в данном случае мы просто выводим текст, как ты просил.
  const noBtn = document.getElementById('noBtn');
  noBtn.style.transform = `translateX(${Math.random() * 20 - 10}px)`;
}

// Создаем падающие сердечки для красоты
function createHeart() {
  const heart = document.createElement('div');
  heart.classList.add('heart-fall');
  heart.innerHTML = '❤️';
  heart.style.left = Math.random() * 100 + 'vw';
  heart.style.animationDuration = Math.random() * 3 + 2 + 's';
  heart.style.position = 'fixed';
  heart.style.top = '-20px';
  heart.style.fontSize = Math.random() * 20 + 10 + 'px';
  heart.style.opacity = Math.random();
  heart.style.zIndex = '1';
  
  document.body.appendChild(heart);
  
  // Падение через CSS анимацию (добавим динамически)
  heart.animate([
    { transform: 'translateY(0)' },
    { transform: `translateY(110vh) rotate(${Math.random() * 360}deg)` }
  ], {
    duration: Math.random() * 3000 + 3000,
    easing: 'linear'
  });

  setTimeout(() => {
    heart.remove();
  }, 5000);
}

setInterval(createHeart, 300);