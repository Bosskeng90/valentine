// Personalize these fields
const HER_NAME = "Angela"; // change to her name
const YOUR_NAME = "Angelo"; // change to your name

// Fill in names in different sections
const herNameSpans = [
  document.getElementById("her-name"),
  document.getElementById("her-name-big"),
  document.getElementById("her-name-message"),
];
herNameSpans.forEach((el) => {
  if (el) el.textContent = HER_NAME;
});

const yourNameSpan = document.getElementById("your-name");
if (yourNameSpan) {
  yourNameSpan.textContent = YOUR_NAME;
}

// Music controls (About Us)
const ourSong = document.getElementById("our-song");
const playSongBtn = document.getElementById("play-song-btn");
if (ourSong && playSongBtn) {
  playSongBtn.addEventListener("click", () => {
    ourSong.play().catch(() => {
      // ignore play errors (browser permissions)
    });
  });
}

// Cute hearts background animation (canvas)
const canvas = document.getElementById("hearts-canvas");
const ctx = canvas.getContext("2d");

let hearts = [];
let width, height;

function resizeCanvas() {
  width = canvas.width = window.innerWidth;
  height = canvas.height = window.innerHeight;
}

window.addEventListener("resize", resizeCanvas);
resizeCanvas();

function createHeart(x, y, size, vy, alpha) {
  return { x, y, size, vy, alpha, vx: (Math.random() - 0.5) * 0.4 };
}

function drawHeart(h) {
  const s = h.size;
  ctx.save();
  ctx.translate(h.x, h.y);
  ctx.scale(s, s);
  ctx.beginPath();
  ctx.moveTo(0, -1);
  ctx.bezierCurveTo(1, -2.5, 3, -1.5, 3, 0.3);
  ctx.bezierCurveTo(3, 2, 1.6, 3, 0, 4);
  ctx.bezierCurveTo(-1.6, 3, -3, 2, -3, 0.3);
  ctx.bezierCurveTo(-3, -1.5, -1, -2.5, 0, -1);
  ctx.closePath();
  ctx.fillStyle = `rgba(248, 187, 208, ${h.alpha})`;
  ctx.fill();
  ctx.restore();
}

function populateHearts() {
  hearts = [];
  const count = 40;
  for (let i = 0; i < count; i++) {
    hearts.push(
      createHeart(
        Math.random() * width,
        Math.random() * height,
        0.5 + Math.random() * 0.9,
        0.3 + Math.random() * 0.6,
        0.2 + Math.random() * 0.6
      )
    );
  }
}

populateHearts();

function updateHearts() {
  ctx.clearRect(0, 0, width, height);
  hearts.forEach((h) => {
    h.y -= h.vy;
    h.x += h.vx;
    if (h.y < -20 || h.x < -20 || h.x > width + 20) {
      h.y = height + 20;
      h.x = Math.random() * width;
    }
    drawHeart(h);
  });
  requestAnimationFrame(updateHearts);
}

updateHearts();

