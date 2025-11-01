const messages = [
  "오늘은 당신의 날입니다! ☀️",
  "긍정적인 에너지가 가득하길 💫",
  "당신의 노력은 반드시 빛날 거예요 🌟",
  "도전은 멋진 시작의 다른 이름입니다 🚀",
  "Smile, you’re amazing 😎"
];

const msg = document.getElementById('msg');
const changeBtn = document.getElementById('change');
const resetBtn = document.getElementById('reset');
let index = 0;

function changeMessage() {
  index = (index + 1) % messages.length;
  msg.classList.remove('glitch');
  void msg.offsetWidth; // reflow for animation reset
  msg.textContent = messages[index];
  msg.classList.add('glitch');
}

function resetMessage() {
  index = 0;
  msg.classList.remove('glitch');
  void msg.offsetWidth;
  msg.textContent = "환영합니다! 🌈";
  msg.classList.add('glitch');
}

changeBtn.addEventListener('click', changeMessage);
resetBtn.addEventListener('click', resetMessage);
