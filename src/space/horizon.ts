import * as THREE from "three";
import { atmosphere } from "./shaders";

/** A credited Earth illustration, not live weather or a scale model of the map. */
export function openingHorizon(day: THREE.Texture, cloudAlpha: THREE.Texture) {
  const group = new THREE.Group();
  const sphere = new THREE.SphereGeometry(37, 128, 96);
  const ground = new THREE.Mesh(sphere, new THREE.MeshStandardMaterial({
    map: day, color: "#60758b", roughness: .92, metalness: 0, envMapIntensity: .02,
  }));
  ground.rotation.y = Math.PI - .25;
  group.add(ground);
  const clouds = new THREE.Mesh(sphere, new THREE.MeshStandardMaterial({
    color: "#8299ae", alphaMap: cloudAlpha, transparent: true,
    opacity: .68, depthWrite: false, roughness: 1, envMapIntensity: .02,
  }));
  clouds.scale.setScalar(1.005); clouds.rotation.y = ground.rotation.y;
  group.add(clouds, atmosphere(37.45, "#81b6dc"));
  const light = new THREE.DirectionalLight("#e0ebff", 2.3);
  light.position.set(-35, 40, -20); light.target = group;
  return { group, ground, clouds, light };
}
