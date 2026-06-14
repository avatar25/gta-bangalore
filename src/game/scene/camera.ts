import { ArcRotateCamera } from "@babylonjs/core/Cameras/arcRotateCamera";
import { Vector3 } from "@babylonjs/core/Maths/math.vector";
import type { Scene } from "@babylonjs/core/scene";

export function createCamera(
  scene: Scene,
  canvas: HTMLCanvasElement,
): ArcRotateCamera {
  const camera = new ArcRotateCamera(
    "neighborhood-camera",
    -Math.PI / 2.7,
    Math.PI / 3.1,
    26,
    new Vector3(0, 1.5, 0),
    scene,
  );

  camera.attachControl(canvas, true);
  camera.lowerRadiusLimit = 12;
  camera.upperRadiusLimit = 42;
  camera.lowerBetaLimit = 0.35;
  camera.upperBetaLimit = Math.PI / 2.15;
  camera.wheelDeltaPercentage = 0.01;
  camera.panningSensibility = 0;
  camera.inertia = 0.82;

  return camera;
}
