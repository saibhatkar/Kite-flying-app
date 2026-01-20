// firki correct roation simulation and cloude and bird init fixs

const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

// Load images
const kiteImg = new Image();
kiteImg.src = "kite.png";

const skyImg = new Image();
skyImg.src = "sky.png";

const firkiImg = new Image();
firkiImg.src = "firki.png";

const cloudImg = new Image();
cloudImg.src = "cloud.png";

// Firki (spool) position at bottom center
const firki = { x: 0, y: 0 };

// Kite state
let kite = { x: 0, y: 250, targetX: 0 };
let stringLength = 250;
let tension = 0;
let wind = 0.3;
let firkiRotation = 0;

// Sky items arrays
const clouds = [];
const birds = [];

// ----------------- Canvas & Resize -----------------
function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  firki.x = canvas.width / 2;
  firki.y = canvas.height - 30;

  kite.x = canvas.width / 2;
  kite.targetX = canvas.width / 2;

  initClouds();
  initBirds();
}

window.addEventListener("resize", resizeCanvas);
resizeCanvas();

// ----------------- Mouse Controls -----------------
canvas.addEventListener("mousemove", (e) => {
  const rect = canvas.getBoundingClientRect();
  kite.targetX = e.clientX - rect.left;
});

canvas.addEventListener(
  "wheel",
  (e) => {
    e.preventDefault();
    if (e.deltaY < 0) {
      stringLength -= 10;
      kite.y -= 6;
      tension += 4;
      firkiRotation += 0.2; // rotation increment
    } else {
      stringLength += 10;
      kite.y += 4;
      tension -= 3;
      firkiRotation -= 0.2; // rotation decrement
    }

    tension = Math.max(0, tension);
    stringLength = Math.max(80, Math.min(400, stringLength));
  },
  { passive: false }
);


// ----------------- Sky Items -----------------
function initClouds() {
  clouds.length = 0;
  for (let i = 0; i < 8; i++) {
    clouds.push({
      x: Math.random() * canvas.width,
      y: Math.random() * (canvas.height / 2),
      speed: 0.2 + Math.random() * 0.5,
      width: 100 + Math.random() * 50,
      height: 60 + Math.random() * 20
    });
  }
}

function initBirds() {
  birds.length = 0;
  for (let i = 0; i < 5; i++) {
    birds.push({
      x: Math.random() * canvas.width,
      y: Math.random() * (canvas.height / 2),
      speed: 1 + Math.random() * 1.5
    });
  }
}

function drawSkyItems() {
  // Draw clouds
  clouds.forEach((cloud) => {
    ctx.drawImage(cloudImg, cloud.x, cloud.y, cloud.width, cloud.height);
    cloud.x += cloud.speed;
    if (cloud.x - cloud.width > canvas.width) cloud.x = -cloud.width;
  });

  // Draw birds
  ctx.strokeStyle = "black";
  birds.forEach((bird) => {
    ctx.beginPath();
    ctx.moveTo(bird.x, bird.y);
    ctx.lineTo(bird.x + 10, bird.y + 5);
    ctx.lineTo(bird.x + 20, bird.y);
    ctx.stroke();
    bird.x -= bird.speed;
    if (bird.x + 20 < 0) bird.x = canvas.width;
  });
}

// ----------------- Kite & Firki -----------------
function update() {
  kite.y -= wind;

  const turnSpeed = Math.max(1, 6 - stringLength / 80);
  kite.x += (kite.targetX - kite.x) * 0.05 * turnSpeed;
  kite.x = Math.max(20, Math.min(canvas.width - 20, kite.x));

  if (tension > 120) {
    alert("🧵 String Broken!");
    resetGame();
  }
}

function resetGame() {
  stringLength = 250;
  tension = 0;
  kite.x = canvas.width / 2;
  kite.y = 250;
  firkiRotation = 0;
}

function drawKite() {
  const kiteWidth = 60;
  const kiteHeight = 80;
  const angle = (kite.targetX - kite.x) * 0.002;

  ctx.save();
  ctx.translate(kite.x, kite.y);
  ctx.rotate(angle);
  ctx.drawImage(kiteImg, -kiteWidth / 2, -kiteHeight / 2, kiteWidth, kiteHeight);
  ctx.restore();
}

function drawFirki() {
  const firkiWidth = 80;
  const firkiHeight = 40;

  ctx.save();
  ctx.translate(firki.x, firki.y);

  // Simulate Y-axis rotation without squishing vertically
  const scaleX = 0.8 + 0.2 * Math.cos(firkiRotation); // 0.8 to 1.0 scale horizontally
  ctx.scale(scaleX, 1);

  ctx.drawImage(firkiImg, -firkiWidth / 2, -firkiHeight / 2, firkiWidth, firkiHeight);
  ctx.restore();
}


// ----------------- Draw Loop -----------------
function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Draw sky background
  ctx.drawImage(skyImg, 0, 0, canvas.width, canvas.height);

  // Draw clouds and birds
  drawSkyItems();

  // Draw thread
  ctx.strokeStyle = "#cf7152";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(firki.x, firki.y);
  ctx.lineTo(kite.x, kite.y);
  ctx.stroke();

  // Draw kite
  drawKite();

  // Draw firki
  drawFirki();
}

// ----------------- Main Loop -----------------
function gameLoop() {
  update();
  draw();
  requestAnimationFrame(gameLoop);
}

gameLoop();
