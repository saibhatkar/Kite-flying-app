// Array to store background kites
const bgKites = [];

// Load kite image for background (can be same or different)
const bgKiteImg = new Image();
bgKiteImg.src = "images/kite.png"; // You can use another image if you want

// Initialize multiple background kites
function initBackgroundKites(canvas, count = 5) {
  bgKites.length = 0;
  for (let i = 0; i < count; i++) {
    bgKites.push({
      x: Math.random() * canvas.width,
      y: Math.random() * (canvas.height / 2),
      speedX: 0.3 + Math.random() * 0.5,
      speedY: 0.1 + Math.random() * 0.2,
      width: 40 + Math.random() * 30,
      height: 50 + Math.random() * 30,
      threadLength: 50 + Math.random() * 100, // each kite has a thread
    });
  }
}

// Update background kite positions
function updateBackgroundKites(canvas) {
  bgKites.forEach((kite) => {
    kite.x += kite.speedX;
    kite.y += kite.speedY;

    // Reset kite if it goes out of canvas
    if (kite.x - kite.width > canvas.width) kite.x = -kite.width;
    if (kite.y - kite.height > canvas.height / 2) kite.y = Math.random() * (canvas.height / 2);
  });
}

// Draw background kites with thread
function drawBackgroundKites(ctx) {
  bgKites.forEach((kite) => {
    // Draw thread (beige)
    ctx.strokeStyle = "#f5f5dc";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(kite.x, kite.y + kite.height / 2);
    ctx.lineTo(kite.x, kite.y + kite.height / 2 + kite.threadLength);
    ctx.stroke();

    // Draw kite
    ctx.drawImage(bgKiteImg, kite.x - kite.width / 2, kite.y - kite.height / 2, kite.width, kite.height);
  });
}
