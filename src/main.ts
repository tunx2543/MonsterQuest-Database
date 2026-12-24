import Phaser from "phaser";
import { gameConfig } from "./game/config";
import "./style.css";

const game = new Phaser.Game(gameConfig);
const loadingMessage = document.querySelector<HTMLParagraphElement>("#loading-message");
const loadingPanel = document.querySelector<HTMLElement>("#loading-panel");
const saveStatus = document.querySelector<HTMLElement>("#save-status");

game.events.on("assets-ready", () => loadingPanel?.classList.add("is-hidden"));
game.events.on("assets-error", (message: string) => {
  if (loadingMessage) loadingMessage.textContent = message;
  loadingPanel?.classList.add("has-error");
});
game.events.on("save-status", (message: string) => {
  if (saveStatus) saveStatus.textContent = message;
});

const directionButtons = document.querySelectorAll<HTMLButtonElement>("[data-dir]");
directionButtons.forEach((button) => {
  const direction = button.dataset.dir as "up" | "down" | "left" | "right";
  const start = (event: Event) => {
    event.preventDefault();
    game.events.emit("move-start", direction);
  };
  const stop = (event: Event) => {
    event.preventDefault();
    game.events.emit("move-stop", direction);
  };
  button.addEventListener("pointerdown", start);
  button.addEventListener("pointerup", stop);
  button.addEventListener("pointerleave", stop);
  button.addEventListener("pointercancel", stop);
});
document.querySelector("#interact-button")?.addEventListener("click", () => game.events.emit("interact"));
document.querySelector("#menu-button")?.addEventListener("click", () => game.events.emit("open-menu"));
document.querySelector("#sound-toggle")?.addEventListener("click", () => game.events.emit("toggle-sound"));

window.addEventListener("beforeunload", () => game.destroy(true));
