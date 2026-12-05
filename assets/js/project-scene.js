const scene = document.querySelector(".scene");
const parts = Array.from(document.querySelectorAll(".parts button"), button => button.dataset.part);
const controls = document.querySelectorAll("[data-part]");
const counter = document.querySelector("#counter");
let current = 0;

function selectPart(part) {
  current = parts.indexOf(part);
  scene.dataset.active = part;
  for (const control of controls) {
    control.setAttribute("aria-pressed", String(control.dataset.part === part));
  }
  for (const name of parts) {
    document.getElementById("note-" + name).hidden = name !== part;
  }
  counter.textContent = (current + 1) + " of " + parts.length;
}

for (const control of controls) {
  control.addEventListener("click", () => selectPart(control.dataset.part));
}
for (const object of scene.querySelectorAll("[data-hit]")) {
  object.addEventListener("click", event => {
    event.stopPropagation();
    selectPart(object.dataset.hit);
  });
}
document.getElementById("prev").addEventListener("click", () => selectPart(parts[(current + parts.length - 1) % parts.length]));
document.getElementById("next").addEventListener("click", () => selectPart(parts[(current + 1) % parts.length]));
document.querySelector(".browse").hidden = false;
selectPart(parts[0]);

const motion = document.getElementById("motion");
const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
function pauseMotion(paused) {
  scene.classList.toggle("paused", paused);
  document.getElementById("motion-label").textContent = paused ? "Play motion" : "Pause motion";
}
pauseMotion(preference.matches);
preference.addEventListener("change", event => pauseMotion(event.matches));
motion.addEventListener("click", () => pauseMotion(!scene.classList.contains("paused")));
motion.hidden = false;
