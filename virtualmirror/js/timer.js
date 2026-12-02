const duration = 10 * 60 * 1000;
const time = document.getElementById("time");
const status = document.getElementById("status");
const toggle = document.getElementById("toggle");
const reset = document.getElementById("reset");
const progress = document.getElementById("progress");

let remaining = duration;
let deadline = 0;
let intervalId = null;
let running = false;

function render() {
  const seconds = Math.ceil(remaining / 1000);
  const minutes = Math.floor(seconds / 60);
  const rest = seconds % 60;
  time.textContent = `${String(minutes).padStart(2, "0")}:${String(rest).padStart(2, "0")}`;
  progress.style.width = `${((duration - remaining) / duration) * 100}%`;
}

function finish() {
  clearInterval(intervalId);
  intervalId = null;
  running = false;
  remaining = 0;
  render();
  status.textContent = "Temps écoulé";
  toggle.textContent = "Terminé";
  toggle.disabled = true;
}

function tick() {
  remaining = Math.max(0, deadline - performance.now());
  render();
  if (remaining === 0) finish();
}

toggle.addEventListener("click", () => {
  if (running) {
    remaining = Math.max(0, deadline - performance.now());
    clearInterval(intervalId);
    intervalId = null;
    running = false;
    toggle.textContent = "Reprendre";
    status.textContent = "En pause";
    render();
    return;
  }

  running = true;
  deadline = performance.now() + remaining;
  toggle.textContent = "Pause";
  status.textContent = "En cours";
  intervalId = setInterval(tick, 100);
  tick();
});

reset.addEventListener("click", () => {
  clearInterval(intervalId);
  intervalId = null;
  running = false;
  remaining = duration;
  toggle.disabled = false;
  toggle.textContent = "Démarrer";
  status.textContent = "Prêt";
  render();
});

render();
