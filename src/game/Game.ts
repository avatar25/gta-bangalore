import { Engine } from "@babylonjs/core/Engines/engine";
import type { Scene } from "@babylonjs/core/scene";
import { createScene } from "./scene/createScene";

export class Game {
  private readonly engine: Engine;
  private scene: Scene | null = null;

  constructor(private readonly canvas: HTMLCanvasElement) {
    this.engine = new Engine(canvas, true, {
      adaptToDeviceRatio: true,
      antialias: true,
      preserveDrawingBuffer: false,
      stencil: true,
    });
  }

  async start(): Promise<void> {
    this.scene = createScene(this.engine, this.canvas);
    await this.scene.whenReadyAsync();

    this.engine.runRenderLoop(() => {
      this.scene?.render();
    });

    window.addEventListener("resize", this.handleResize);
    window.addEventListener("pagehide", this.dispose, { once: true });
  }

  private readonly handleResize = (): void => {
    this.engine.resize();
  };

  private readonly dispose = (): void => {
    window.removeEventListener("resize", this.handleResize);
    this.scene?.dispose();
    this.engine.dispose();
  };
}
