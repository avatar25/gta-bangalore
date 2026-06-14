import { Color3 } from "@babylonjs/core/Maths/math.color";
import { Vector3 } from "@babylonjs/core/Maths/math.vector";
import { DirectionalLight } from "@babylonjs/core/Lights/directionalLight";
import { HemisphericLight } from "@babylonjs/core/Lights/hemisphericLight";
import type { Scene } from "@babylonjs/core/scene";

export function createLighting(scene: Scene): void {
  const skyLight = new HemisphericLight(
    "soft-sky-light",
    new Vector3(0.2, 1, 0.1),
    scene,
  );
  skyLight.intensity = 0.9;
  skyLight.diffuse = Color3.FromHexString("#ffe4bb");
  skyLight.groundColor = Color3.FromHexString("#54746a");

  const sun = new DirectionalLight(
    "morning-sun",
    new Vector3(-0.7, -1, 0.45),
    scene,
  );
  sun.position = new Vector3(12, 20, -14);
  sun.intensity = 1.15;
  sun.diffuse = Color3.FromHexString("#ffd29a");
}
