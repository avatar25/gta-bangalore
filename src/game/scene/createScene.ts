import { Color3, Color4 } from "@babylonjs/core/Maths/math.color";
import { Vector3 } from "@babylonjs/core/Maths/math.vector";
import { MeshBuilder } from "@babylonjs/core/Meshes/meshBuilder";
import { StandardMaterial } from "@babylonjs/core/Materials/standardMaterial";
import type { Engine } from "@babylonjs/core/Engines/engine";
import { Scene } from "@babylonjs/core/scene";
import "@babylonjs/core/Rendering/depthRendererSceneComponent";
import { createCamera } from "./camera";
import { createLighting } from "./lighting";

export function createScene(
  engine: Engine,
  canvas: HTMLCanvasElement,
): Scene {
  const scene = new Scene(engine);
  scene.clearColor = Color4.FromHexString("#9fc6c4ff");
  scene.ambientColor = Color3.FromHexString("#c7d7c4");
  scene.fogMode = Scene.FOGMODE_EXP2;
  scene.fogDensity = 0.008;
  scene.fogColor = Color3.FromHexString("#9fc6c4");

  createCamera(scene, canvas);
  createLighting(scene);
  createGround(scene);

  return scene;
}

function createGround(scene: Scene): void {
  const ground = MeshBuilder.CreateGround(
    "neighborhood-ground",
    { width: 80, height: 80, subdivisions: 2 },
    scene,
  );

  const material = new StandardMaterial("ground-material", scene);
  material.diffuseColor = Color3.FromHexString("#66876f");
  material.specularColor = new Color3(0.04, 0.04, 0.04);
  material.ambientColor = Color3.FromHexString("#7f9d7d");

  ground.material = material;
  ground.position = Vector3.Zero();
  ground.receiveShadows = true;
}
