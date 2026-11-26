import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";

/**
 * Navigation illustration based on the supplied dry-land Duburi photograph.
 * One enclosure, a circular camera port, latched hatch, cut-out skids and six
 * thrusters. Proportions are illustrative: this is not CAD or a fabrication model.
 * Parts use the same instancing pass as the other observatory artefacts.
 */
export function duburiParts(): THREE.Mesh[] {
  const parts: THREE.Mesh[] = [];
  const metal = new THREE.MeshStandardMaterial({ color: "#afb8bb", metalness: .78, roughness: .31 });
  const edge = new THREE.MeshStandardMaterial({ color: "#d2bd86", metalness: .8, roughness: .38 });
  const dark = new THREE.MeshStandardMaterial({ color: "#182127", metalness: .28, roughness: .42 });
  const rubber = new THREE.MeshStandardMaterial({ color: "#111619", roughness: .84 });
  const blade = new THREE.MeshStandardMaterial({ color: "#303a40", metalness: .35, roughness: .32 });
  const red = new THREE.MeshStandardMaterial({ color: "#af283c", metalness: .4, roughness: .36 });
  const glass = new THREE.MeshPhysicalMaterial({ color: "#152d35", metalness: .25, roughness: .13, clearcoat: 1 });
  const lens = new THREE.MeshPhysicalMaterial({ color: "#07191e", metalness: .5, roughness: .06, clearcoat: 1 });
  const shell = new RoundedBoxGeometry(1, 1, 1, 3, .065);
  const bolt = new THREE.CylinderGeometry(.023, .023, .018, 6);
  const shaft = new THREE.CylinderGeometry(1, 1, 1, 24);
  const strut = new THREE.BoxGeometry(1, 1, 1);
  const direction = new THREE.Vector3();
  const up = new THREE.Vector3(0, 1, 0);
  const add = (geo: THREE.BufferGeometry, mat: THREE.Material, x: number, y: number, z: number, sx = 1, sy = 1, sz = 1) => {
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(x, y, z); mesh.scale.set(sx, sy, sz); parts.push(mesh);
    return mesh;
  };
  const bar = (a: number[], b: number[], width: number, mat: THREE.Material = dark) => {
    direction.set(b[0] - a[0], b[1] - a[1], b[2] - a[2]);
    const length = direction.length();
    const mesh = add(strut, mat, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2, width, length, width);
    mesh.quaternion.setFromUnitVectors(up, direction.divideScalar(length));
  };

  // The enclosure is a box, not the two generic tubes in the previous symbol.
  add(shell, metal, 0, .17, 0, 1.45, .88, 1.18);
  add(shell, dark, 0, .17, .603, 1.35, .78, .035);
  add(shell, glass, 0, .17, .626, 1.25, .69, .018);
  for (const x of [-.71, .71]) {
    add(shell, dark, x, .19, 0, .065, .91, 1.2);
    add(shell, edge, x, -.29, 0, .065, .08, 1.25);
  }

  // Front optical window, retaining ring and its individual fasteners.
  const port = new THREE.CylinderGeometry(.27, .27, .058, 48);
  const seal = new THREE.TorusGeometry(.215, .026, 8, 48);
  add(port, edge, -.12, .17, .66).rotation.x = Math.PI / 2;
  add(seal, dark, -.12, .17, .701);
  add(new THREE.CircleGeometry(.19, 48), glass, -.12, .17, .706);
  add(new THREE.CircleGeometry(.075, 32), lens, -.12, .17, .71);
  add(new THREE.CircleGeometry(.031, 24), dark, -.12, .17, .713);
  for (let i = 0; i < 8; i++) {
    const a = i * Math.PI / 4;
    add(bolt, metal, -.12 + Math.cos(a) * .237, .17 + Math.sin(a) * .237, .705).rotation.x = Math.PI / 2;
  }

  // Top hatch and the red over-centre latch handles visible in the photograph.
  add(shaft, edge, 0, .642, 0, .49, .045, .49);
  add(shaft, dark, 0, .67, 0, .455, .014, .455);
  add(shaft, metal, 0, .68, 0, .422, .014, .422);
  for (let i = 0; i < 12; i++) {
    const a = i * Math.PI / 6;
    add(bolt, metal, Math.cos(a) * .467, .672, Math.sin(a) * .467);
  }
  const handleCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, .15, 0),
    new THREE.Vector3(.035, .185, 0), new THREE.Vector3(.12, .185, 0),
    new THREE.Vector3(.145, .15, 0), new THREE.Vector3(.145, 0, 0),
  ]);
  const handle = new THREE.TubeGeometry(handleCurve, 16, .015, 6, false);
  for (const x of [-.65, 0, .55]) for (const z of [-.54, .54]) {
    add(shell, dark, x, .58, z, .21, .15, .095);
    add(handle, red, x - .07, .66, z);
    add(shaft, edge, x, .67, z, .028, .1, .028);
  }

  // Cut-out side skids: holes and a finite plate edge, rather than solid blocks.
  const skid = new THREE.Shape();
  skid.moveTo(-.94, -.91); skid.lineTo(-.94, -.74); skid.lineTo(-.61, -.29);
  skid.lineTo(.61, -.29); skid.lineTo(.94, -.74); skid.lineTo(.94, -.91); skid.closePath();
  for (const sign of [-1, 1]) {
    const hole = new THREE.Path();
    hole.moveTo(sign * .79, -.77); hole.lineTo(sign * .17, -.77);
    hole.lineTo(sign * .5, -.4); hole.closePath(); skid.holes.push(hole);
  }
  const skidGeo = new THREE.ExtrudeGeometry(skid, { depth: .042, bevelEnabled: true, bevelSize: .009, bevelThickness: .009, bevelSegments: 2, steps: 1 });
  for (const x of [-.66, .62]) {
    add(skidGeo, edge, x, 0, 0).rotation.y = Math.PI / 2;
    for (const z of [-.48, 0, .48]) add(bolt, metal, x + .02, -.32, z);
  }
  for (const z of [-.73, .73]) add(shell, dark, 0, -.87, z, 1.45, .06, .12);

  // Shared shroud and propeller geometry for the six visible thrusters.
  const shroudShape = new THREE.Shape(); shroudShape.absarc(0, 0, .205, 0, Math.PI * 2, false);
  const bore = new THREE.Path(); bore.absarc(0, 0, .17, 0, Math.PI * 2, true); shroudShape.holes.push(bore);
  const shroud = new THREE.ExtrudeGeometry(shroudShape, { depth: .22, bevelEnabled: true, bevelSize: .012, bevelThickness: .012, bevelSegments: 2, curveSegments: 24, steps: 1 });
  const hub = new THREE.CylinderGeometry(.061, .07, .13, 20);
  const bladeShape = new THREE.Shape();
  bladeShape.moveTo(.035, -.015); bladeShape.quadraticCurveTo(.13, -.075, .162, -.006);
  bladeShape.quadraticCurveTo(.14, .027, .055, .025); bladeShape.closePath();
  const prop = new THREE.ExtrudeGeometry(bladeShape, { depth: .014, bevelEnabled: true, bevelSize: .006, bevelThickness: .004, bevelSegments: 1, steps: 1 });
  const thruster = (x: number, y: number, z: number, vertical: boolean) => {
    const start = parts.length;
    add(shroud, dark, 0, 0, -.11);
    add(hub, blade, 0, 0, .015).rotation.x = Math.PI / 2;
    for (let i = 0; i < 3; i++) {
      const a = i * Math.PI * 2 / 3;
      add(prop, blade, 0, 0, .045).rotation.z = a;
      bar([Math.cos(a) * .06, Math.sin(a) * .06, -.08], [Math.cos(a) * .18, Math.sin(a) * .18, -.08], .022);
    }
    const rotation = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), vertical ? -Math.PI / 2 : 0);
    const translation = new THREE.Vector3(x, y, z);
    for (let i = start; i < parts.length; i++) {
      parts[i].position.applyQuaternion(rotation).add(translation);
      parts[i].quaternion.premultiply(rotation);
    }
  };
  for (const x of [-1.03, 1.03]) {
    thruster(x, .18, -.08, false);
    bar([x, .18, -.08], [Math.sign(x) * .68, .18, -.08], .09);
  }
  for (const x of [-1.43, 1.43]) for (const z of [-.43, .43]) {
    thruster(x, .03, z, true);
    bar([Math.sign(x) * .66, .12, z], [x, .12, z], .065);
  }

  // Curved cable runs give the mounts a connection, without inventing internals.
  for (const sign of [-1, 1]) for (const z of [-.43, .43]) {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(sign * .7, .1, z * .65),
      new THREE.Vector3(sign * .92, -.05, z),
      new THREE.Vector3(sign * 1.22, -.09, z),
      new THREE.Vector3(sign * 1.43, .02, z),
    ]);
    add(new THREE.TubeGeometry(curve, 16, .014, 6, false), rubber, 0, 0, 0);
  }
  return parts;
}
