"use client";
/*
 * Arati's hull as an engineering drawing: hidden-line edges from the real CAD,
 * turning slowly. Drag to turn it; scroll and it comes apart along the CAD's
 * own explode directions (fairings, pressure can, thrusters).
 */
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { parseHull } from "./hull-data";

type Hull = { mesh: THREE.BufferGeometry; edges: THREE.BufferGeometry; meshBase: Float32Array; edgeBase: Float32Array; meshPart: Uint8Array; edgePart: Uint8Array; dirs: Float32Array };

function build(buf: ArrayBuffer): Hull {
  const h = parseHull(buf);
  const mesh = new THREE.BufferGeometry();
  mesh.setAttribute("position", new THREE.BufferAttribute(new Float32Array(h.base), 3));
  mesh.setIndex(new THREE.BufferAttribute(h.idx, 1));
  const edges = new THREE.EdgesGeometry(mesh, 28);
  const ep = edges.getAttribute("position").array as Float32Array;
  const key = (x: number, y: number, z: number) => `${Math.round(x * 3000)},${Math.round(y * 3000)},${Math.round(z * 3000)}`;
  const map = new Map<string, number>();
  for (let i = 0; i < h.parts.length; i++) map.set(key(h.base[i * 3], h.base[i * 3 + 1], h.base[i * 3 + 2]), h.parts[i]);
  const edgePart = new Uint8Array(ep.length / 3);
  for (let i = 0; i < edgePart.length; i++) edgePart[i] = map.get(key(ep[i * 3], ep[i * 3 + 1], ep[i * 3 + 2])) ?? 0;
  return { mesh, edges, meshBase: h.base, edgeBase: new Float32Array(ep), meshPart: h.parts, edgePart, dirs: h.dirs };
}

function apply(g: THREE.BufferGeometry, base: Float32Array, part: Uint8Array, dirs: Float32Array, k: number) {
  const a = g.getAttribute("position") as THREE.BufferAttribute, arr = a.array as Float32Array;
  for (let i = 0; i < part.length; i++) { const p = part[i] * 3; arr[i * 3] = base[i * 3] + dirs[p] * k; arr[i * 3 + 1] = base[i * 3 + 1] + dirs[p + 1] * k; arr[i * 3 + 2] = base[i * 3 + 2] + dirs[p + 2] * k; }
  a.needsUpdate = true;
}

function Model({ hull, explode, colours }: { hull: Hull; explode: React.RefObject<number>; colours: { line: string; fill: string } }) {
  const cur = useRef(-1);
  const group = useRef<THREE.Group>(null);
  const { invalidate } = useThree();
  useFrame((_, dt) => {
    const target = explode.current ?? 0;
    const next = cur.current < 0 ? target : cur.current + (target - cur.current) * Math.min(1, dt * 6);
    if (Math.abs(next - cur.current) > 1e-4) {
      cur.current = next;
      const k = next * 0.55;
      apply(hull.mesh, hull.meshBase, hull.meshPart, hull.dirs, k);
      apply(hull.edges, hull.edgeBase, hull.edgePart, hull.dirs, k);
      invalidate();
    }
  });
  return (
    <group ref={group} scale={1.5}>
      <mesh geometry={hull.mesh}>
        <meshBasicMaterial color={colours.fill} polygonOffset polygonOffsetFactor={1} polygonOffsetUnits={1} side={THREE.DoubleSide} />
      </mesh>
      <lineSegments geometry={hull.edges}>
        <lineBasicMaterial color={colours.line} />
      </lineSegments>
    </group>
  );
}

export default function HullScene({ explode, onReady }: { explode: React.RefObject<number>; onReady: () => void }) {
  const [hull, setHull] = useState<Hull | null>(null);
  const [colours, setColours] = useState({ line: "#1650d0", fill: "#f7f7f4" });
  const reduce = useMemo(() => typeof window !== "undefined" && matchMedia("(prefers-reduced-motion: reduce)").matches, []);
  useEffect(() => {
    const read = () => { const s = getComputedStyle(document.documentElement); setColours({ line: s.getPropertyValue("--sig").trim(), fill: s.getPropertyValue("--bg").trim() }); };
    read(); addEventListener("themechange", read);
    fetch("/media/hull.arti").then((r) => r.arrayBuffer()).then((b) => { setHull(build(b)); onReady(); }).catch(() => {});
    return () => removeEventListener("themechange", read);
  }, [onReady]);
  if (!hull) return null;
  return (
    <Canvas dpr={[1, 2]} camera={{ fov: 24, position: [3.2, 2.0, 3.6] }} gl={{ antialias: true, alpha: true }} frameloop="always">
      <Model hull={hull} explode={explode} colours={colours} />
      <OrbitControls enableZoom={false} enablePan={false} autoRotate={!reduce} autoRotateSpeed={0.7} enableDamping rotateSpeed={0.6} />
    </Canvas>
  );
}
