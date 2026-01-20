import { initClouds, initBirds, drawSkyItems } from './skyItems.js';


const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

// Load images
const kiteImg = new Image();
kiteImg.src = "kite.png";

const skyImg = new Image();
skyImg.src = "sky.png";

const firkiImg = new Image();
firkiImg.src = "firki.png";

// Firki (spool) position at bottom center
const firki = {
  x: 0,
  y: 0
};

let kite = {
  x: 0,
  y: 250,
  targetX: 0
};

let stringLength = 250;
let tension = 0;
let wind = 0.3;
let firkiRotation = 0; // rotation angle for Y-axis simulation

// Resize canvas to full screen
function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  firki.x = canvas.width / 2;
  firki.y = canvas.height - 30;

  kite.x = canvas.width / 2;
  kite.targetX = canvas.width / 2;
}

resizeCanvas();
window.addEventListener("resize", resizeCanvas);

// Mouse move → steer kite left/right
canvas.addEventListener("mousemove", (e) => {
  const rect = canvas.getBoundingClientRect();
  kite.targetX = e.clientX - rect.left;
});

// Mouse wheel → roll / loose string
canvas.addEventListener(
  "wheel",
  (e) => {
    e.preventDefault();

    if (e.deltaY < 0) {
      // Roll in
      stringLength -= 10;
      kite.y -= 6;
      tension += 4;
      firkiRotation += 0.2; // increase rotation
    } else {
      // Loose string
      stringLength += 10;
      kite.y += 4;
      tension -= 3;
      firkiRotation -= 0.2;
    }

    tension = Math.max(0, tension);
    stringLength = Math.max(80, Math.min(400, stringLength));
  },
  { passive: false }
);

function update() {
  // Wind effect - kite lifted by wind
  kite.y -= wind;

  // Smooth left/right steering
  const turnSpeed = Math.max(1, 6 - stringLength / 80);
  kite.x += (kite.targetX - kite.x) * 0.05 * turnSpeed;

  // Keep kite inside canvas horizontally
  kite.x = Math.max(20, Math.min(canvas.width - 20, kite.x));

  // String break condition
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

// Draw kite image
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

// Draw firki with Y-axis rotation simulation
function drawFirki() {
  const firkiWidth = 80;
  const firkiHeight = 40;

  ctx.save();
  ctx.translate(firki.x, firki.y);

  // Smooth Y-axis rolling illusion without squishing
  const scaleX = 0.8 + 0.2 * Math.sin(firkiRotation); 
  ctx.scale(scaleX, 1);

  ctx.drawImage(firkiImg, -firkiWidth / 2, -firkiHeight / 2, firkiWidth, firkiHeight);
  ctx.restore();
}


function draw() {
  // Clear canvas
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Draw sky background
  ctx.drawImage(skyImg, 0, 0, canvas.width, canvas.height);

  // Draw thread (beige)
//   ctx.strokeStyle = "#f5f5dc";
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

  // Draw tension HUD
  ctx.fillStyle = "black";
  ctx.font = "16px Arial";
//   ctx.fillText("Tension: " + Math.floor(tension), 10, 20);
}

// Main game loop
function gameLoop() {
  update();
  draw();
  requestAnimationFrame(gameLoop);
}

gameLoop();
