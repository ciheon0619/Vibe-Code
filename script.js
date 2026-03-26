const card = document.getElementById("card");
const glow = document.querySelector(".cursor-glow");
const btn = document.getElementById("modeBtn");

// 다크모드 토글
btn.addEventListener("click", toggleMode);

function toggleMode() {
  document.body.classList.toggle("light-mode");

  if (document.body.classList.contains("light-mode")) {
    localStorage.setItem("theme", "light");
    btn.textContent = "☀️";
  } else {
    localStorage.setItem("theme", "dark");
    btn.textContent = "🌙";
  }
}

// 초기 상태
window.addEventListener("load", () => {
  if (localStorage.getItem("theme") === "light") {
    document.body.classList.add("light-mode");
    btn.textContent = "☀️";
  } else {
    btn.textContent = "🌙";
  }
});

// 카드 움직임 + 빛
card.addEventListener("mousemove", (e) => {
  const rect = card.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;

  const centerX = rect.width / 2;
  const centerY = rect.height / 2;

  const rotateX = -(y - centerY) / 15;
  const rotateY = (x - centerX) / 15;

  card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;

  const percentX = (x / rect.width) * 100;
  const percentY = (y / rect.height) * 100;

  const isLight = document.body.classList.contains("light-mode");

  const lightColor = isLight
    ? "rgba(255,140,0,0.3)"
    : "rgba(255,255,255,0.15)";

  card.style.background = `
    radial-gradient(circle at ${percentX}% ${percentY},
    ${lightColor},
    var(--card))
  `;
});

// 카드 리셋
card.addEventListener("mouseleave", () => {
  card.style.transform = "rotateX(0) rotateY(0)";
  card.style.background = "var(--card)";
});

// 마우스 글로우
document.addEventListener("mousemove", (e) => {
  glow.style.left = e.clientX + "px";
  glow.style.top = e.clientY + "px";

  const isLight = document.body.classList.contains("light-mode");

  glow.style.background = isLight
    ? "radial-gradient(circle, rgba(255,140,0,0.35), transparent)"
    : "radial-gradient(circle, rgba(255,255,255,0.2), transparent)";
});

const slides = document.querySelector(".slides");
const slideImages = document.querySelectorAll(".slide");
const prevBtn = document.querySelector(".prev");
const nextBtn = document.querySelector(".next");

let index = 0;

// 슬라이드 이동 함수
function showSlide(i) {
  if (i < 0) index = slideImages.length - 1;
  else if (i >= slideImages.length) index = 0;
  else index = i;

  slides.style.transform = slides.style.transform = `translateX(-${index * 100}%)`;
}

// 버튼 클릭
prevBtn.addEventListener("click", () => {
  showSlide(index - 1);
});

nextBtn.addEventListener("click", () => {
  showSlide(index + 1);
});

// 자동 슬라이드 (3초)
setInterval(() => {
  showSlide(index + 1);
}, 5000);

