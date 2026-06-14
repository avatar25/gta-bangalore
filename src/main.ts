import "./style.css";
import { Game } from "./game/Game";

const canvas = document.querySelector<HTMLCanvasElement>("#game-canvas");

if (!canvas) {
  throw new Error("Game canvas was not found.");
}

const game = new Game(canvas);

void game.start().catch((error: unknown) => {
  console.error("Failed to start GTA Bangalore:", error);

  const status = document.querySelector<HTMLElement>("#game-status");
  if (status) {
    status.textContent = "Unable to start the game";
    status.dataset.state = "error";
  }
});
