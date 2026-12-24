import Phaser from "phaser";
import { gameConfig } from "./game/config";
import "./style.css";

const game = new Phaser.Game(gameConfig);
const loadingMessage = document.querySelector<HTMLParagraphElement>("#loading-message");
const loadingPanel = document.querySelector<HTMLElement>("#loading-panel");
const saveStatus = document.querySelector<HTMLElement>("#save-status");
const dialoguePanel = document.querySelector<HTMLElement>("#dialogue-panel");
const dialogueName = document.querySelector<HTMLElement>("#dialogue-name");
const dialogueText = document.querySelector<HTMLElement>("#dialogue-text");
const closeDialogue = () => dialoguePanel?.classList.remove("is-visible");

game.events.on("assets-ready", () => loadingPanel?.classList.add("is-hidden"));
game.events.on("assets-error", (message: string) => {
  if (loadingMessage) loadingMessage.textContent = message;
  loadingPanel?.classList.add("has-error");
});
game.events.on("save-status", (message: string) => {
  if (saveStatus) saveStatus.textContent = message;
});
game.events.on("dialogue-show", (name: string, message: string, role: string) => {
  if (dialogueName) dialogueName.textContent = name;
  if (dialogueText) dialogueText.textContent = message;
  dialoguePanel?.classList.add("is-visible");
});
game.events.on("dialogue-hide", closeDialogue);
document.querySelector("#dialogue-close")?.addEventListener("click", closeDialogue);

const directionButtons = document.querySelectorAll<HTMLButtonElement>("[data-dir]");
directionButtons.forEach((button) => {
  const direction = button.dataset.dir as "up" | "down" | "left" | "right";
  const start = (event: PointerEvent) => {
    event.preventDefault();
    // Capture the touch so dragging a thumb outside the D-pad does not
    // trigger pointerleave and interrupt continuous movement.
    try { button.setPointerCapture(event.pointerId); } catch { /* pointer may already be released */ }
    game.events.emit("move-start", direction);
  };
  const stop = (event: PointerEvent) => {
    event.preventDefault();
    game.events.emit("move-stop", direction);
    try {
      if (button.hasPointerCapture(event.pointerId)) button.releasePointerCapture(event.pointerId);
    } catch { /* pointer capture may already have been lost */ }
  };
  button.addEventListener("pointerdown", start);
  button.addEventListener("pointerup", stop);
  button.addEventListener("pointercancel", stop);
  button.addEventListener("lostpointercapture", (event) => {
    game.events.emit("move-stop", direction);
  });
});
document.querySelector("#interact-button")?.addEventListener("click", () => game.events.emit("interact"));
document.querySelector("#menu-button")?.addEventListener("click", () => game.events.emit("open-menu"));
document.querySelector("#sound-toggle")?.addEventListener("click", () => game.events.emit("toggle-sound"));

window.addEventListener("beforeunload", () => game.destroy(true));
