const canvas = document.getElementById("snow");
const ctx = canvas.getContext("2d");

let running = true;

function resize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resize();
window.addEventListener("resize", resize);


let speed = 1;
let density = 200;
let paused = false;

let flakes = [];
let lastTime = performance.now();

function createFlakes() {
  flakes = [];
  for (let i = 0; i < density; i++) {
    flakes.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 2.5 + 1,
      vy: Math.random() * 0.6 + 0.4,
      vx: Math.random() * 0.4 - 0.2,
      sway: Math.random() * 100,
    });
  }
}

createFlakes();

function update(delta) {
  flakes.forEach(f => {
    f.y += f.vy * speed * delta * 0.06;
    f.x += Math.sin(f.sway += 0.01) * 0.3 + f.vx;

    if (f.y > canvas.height) {
      f.y = -10;
      f.x = Math.random() * canvas.width;
    }
    if (f.x > canvas.width) f.x = 0;
    if (f.x < 0) f.x = canvas.width;
  });
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "rgba(255,255,255,0.9)";

  flakes.forEach(f => {
    ctx.beginPath();
    ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
    ctx.fill();
  });
}

function loop(time) {
  if (!running) return;

  const delta = time - lastTime;
  lastTime = time;

  if (!paused) {
    update(delta);
    draw();
  }

  requestAnimationFrame(loop);
}

requestAnimationFrame(loop);


window.api.receive("snow-update", data => {
  if (data.speed !== undefined) speed = data.speed;
  if (data.density !== undefined) {
    density = data.density;
    createFlakes();
  }
  if (data.paused !== undefined) paused = data.paused;
});


window.addEventListener("beforeunload", () => {
  running = false;
  flakes = [];
  ctx.clearRect(0, 0, canvas.width, canvas.height);
});
