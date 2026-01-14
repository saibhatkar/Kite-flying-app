// skyItems.js

// Sky items arrays
const clouds = [];
const birds = [];

// Initialize clouds
function initClouds(canvas) {
  clouds.length = 0; // clear previous
  for (let i = 0; i < 8; i++) {
    clouds.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height / 2,
      speed: 0.2 + Math.random() * 0.5,
      width: 80 + Math.random() * 50,
      height: 40 + Math.random() * 20
    });
  }
}

// Initialize birds
function initBirds(canvas) {
  birds.length = 0; // clear previous
  for (let i = 0; i < 5; i++) {
    birds.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height / 2,
      speed: 1 + Math.random() * 1.5
    });
  }
}

// Draw sky items (call every frame)
function drawSkyItems(ctx, canvas) {
  // Draw clouds
  ctx.fillStyle = "white";
  ctx.globalAlpha = 0.8;
  clouds.forEach(cloud => {
    ctx.beginPath();
    ctx.ellipse(cloud.x, cloud.y, cloud.width, cloud.height, 0, 0, 2 * Math.PI);
    ctx.fill();

    // Move cloud slowly
    cloud.x += cloud.speed;
    if (cloud.x - cloud.width > canvas.width) cloud.x = -cloud.width;
  });
  ctx.globalAlpha = 1;

  // Draw birds
  ctx.fillStyle = "black";
  birds.forEach(bird => {
    ctx.beginPath();
    ctx.moveTo(bird.x, bird.y);
    ctx.lineTo(bird.x + 10, bird.y + 5);
    ctx.lineTo(bird.x + 20, bird.y);
    ctx.stroke();

    // Move bird
    bird.x -= bird.speed;
    if (bird.x + 20 < 0) bird.x = canvas.width;
  });
}
