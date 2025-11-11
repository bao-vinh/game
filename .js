const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

let score = 0;
let ball = { x: 200, y: 150, r: 20, vx: 100, vy: 80 }; // position + velocity

// Draw the ball
function drawBall() {
  ctx.beginPath();
  ctx.arc(ball.x, ball.y, ball.r, 0, Math.PI * 2);
  ctx.fillStyle = "yellow";
  ctx.fill();
}

// Update the ball position
function update(dt) {
  ball.x += ball.vx * dt;
  ball.y += ball.vy * dt;

  // Bounce off walls
  if (ball.x - ball.r < 0 || ball.x + ball.r > canvas.width) ball.vx *= -1;
  if (ball.y - ball.r < 0 || ball.y + ball.r > canvas.height) ball.vy *= -1;
}

// When the player clicks the ball
canvas.addEventListener("click", (e) => {
  const rect = canvas.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;
  const dx = x - ball.x;
  const dy = y - ball.y;
  if (dx * dx + dy * dy <= ball.r * ball.r) {
    score++;
    alert("Hit! Score: " + score);
    ball.x = Math.random() * (canvas.width - 40) + 20;
    ball.y = Math.random() * (canvas.height - 40) + 20;
  }
});

let last = 0;
function loop(timestamp) {
  let dt = (timestamp - last) / 1000;
  last = timestamp;
  update(dt);
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  drawBall();
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);
