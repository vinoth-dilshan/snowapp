let paused = false;

document.getElementById("speed").oninput = e => {
  window.api.send("snow-control", { speed: e.target.value });
};

document.getElementById("density").oninput = e => {
  window.api.send("snow-control", { density: e.target.value });
};

document.getElementById("pause").onclick = () => {
  paused = !paused;
  window.api.send("snow-control", { paused });
};

document.getElementById("closeBtn").onclick = () => {
  window.api.send("exit-app");
};
