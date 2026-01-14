const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

// ----------------- Load images -----------------
const kiteImg = new Image();
kiteImg.src = "images/kite.png";

const skyImg = new Image();
skyImg.src = "images/sky.png";

const firkiImg = new Image();
firkiImg.src = "images/firki.png";

const cloudImg = new Image();
cloudImg.src = "images/cloud.png";

// Background kites images from kiteImg folder
const bgKiteImages = [
  "kiteImg/kite1.png",
  "kiteImg/kite2.png",
  "kiteImg/kite3.png",
  "kiteImg/kite4.png",
//   "kiteImg/kite5.png"
];

const bgKiteImgs = bgKiteImages.map(src => {
  const img = new Image();
  img.src = src;
  return img;
});

// ----------------- Game state -----------------
const firki = { x: 0, y: 0 };
let kite = { x: 0, y: 250, targetX: 0 };
let stringLength = 250;
let tension = 0;
let wind = 0.3;
let firkiRotation = 0;

// Sky items
const clouds = [];
const birds = [];
const bgKites = [];

// ----------------- Resize -----------------
function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  firki.x = canvas.width / 2;
  firki.y = canvas.height - 30;

  kite.x = canvas.width / 2;
  kite.targetX = canvas.width / 2;

  initClouds();
  initBirds();
  initBackgroundKites(7); // 7 background kites
}

window.addEventListener("resize", resizeCanvas);
resizeCanvas();

// ----------------- Mouse controls -----------------
canvas.addEventListener("mousemove", e => {
  const rect = canvas.getBoundingClientRect();
  kite.targetX = e.clientX - rect.left;
});

canvas.addEventListener("wheel", e => {
  e.preventDefault();
  if (e.deltaY < 0) {
    // Roll in
    stringLength -= 10;
    kite.y -= 6;
    tension += 4;
    firkiRotation += 0.2;
  } else {
    // Loose string
    stringLength += 10;
    kite.y += 4;
    tension -= 3;
    firkiRotation -= 0.2;
  }

  tension = Math.max(0, tension);
  stringLength = Math.max(80, Math.min(400, stringLength));
}, { passive: false });

// ----------------- Clouds -----------------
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

function drawClouds() {
  clouds.forEach(cloud => {
    ctx.drawImage(cloudImg, cloud.x, cloud.y, cloud.width, cloud.height);
    cloud.x += cloud.speed;
    if (cloud.x - cloud.width > canvas.width) cloud.x = -cloud.width;
  });
}

// ----------------- Birds -----------------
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

function drawBirds() {
  ctx.strokeStyle = "black";
  birds.forEach(bird => {
    ctx.beginPath();
    ctx.moveTo(bird.x, bird.y);
    ctx.lineTo(bird.x + 10, bird.y + 5);
    ctx.lineTo(bird.x + 20, bird.y);
    ctx.stroke();
    bird.x -= bird.speed;
    if (bird.x + 20 < 0) bird.x = canvas.width;
  });
}

// ----------------- Background Kites -----------------
function initBackgroundKites(count = 5) {
  bgKites.length = 0;
  for (let i = 0; i < count; i++) {
    const imgIndex = Math.floor(Math.random() * bgKiteImgs.length);
    bgKites.push({
      x: Math.random() * canvas.width,
      y: Math.random() * (canvas.height / 2),
      speedX: 0.3 + Math.random() * 0.5,
      speedY: 0.1 + Math.random() * 0.2,
      width: 40 + Math.random() * 30,
      height: 50 + Math.random() * 30,
      threadLength: 50 + Math.random() * 100,
      img: bgKiteImgs[imgIndex]
    });
  }
}

function updateBackgroundKites() {
  bgKites.forEach(k => {
    k.x += k.speedX;
    k.y += k.speedY;
    if (k.x - k.width > canvas.width) k.x = -k.width;
    if (k.y - k.height > canvas.height / 2) k.y = Math.random() * (canvas.height / 2);
  });
}

function drawBackgroundKites() {
  bgKites.forEach(k => {
    ctx.strokeStyle = "transparent";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(k.x, k.y + k.height / 2);
    ctx.lineTo(k.x, k.y + k.height / 2 + k.threadLength);
    ctx.stroke();

    ctx.drawImage(k.img, k.x - k.width / 2, k.y - k.height / 2, k.width, k.height);
  });
}

// ----------------- Main Kite & Firki -----------------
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

  // Simulate Y-axis rotation
  const scaleX = 0.8 + 0.2 * Math.cos(firkiRotation);
  ctx.scale(scaleX, 1);

  ctx.drawImage(firkiImg, -firkiWidth / 2, -firkiHeight / 2, firkiWidth, firkiHeight);
  ctx.restore();
}

// ----------------- Draw Loop -----------------
function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Sky
  ctx.drawImage(skyImg, 0, 0, canvas.width, canvas.height);

  drawClouds();
  drawBirds();
  drawBackgroundKites();

  // Main kite thread
  ctx.strokeStyle = "#cf7152";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(firki.x, firki.y);
  ctx.lineTo(kite.x, kite.y);
  ctx.stroke();

  drawKite();
  drawFirki();
}

// ----------------- Game Loop -----------------
function gameLoop() {
  update();
  updateBackgroundKites();
  draw();
  requestAnimationFrame(gameLoop);
}

gameLoop();
