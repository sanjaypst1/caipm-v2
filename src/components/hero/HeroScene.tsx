"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Sphere } from "@react-three/drei";
import { useMemo, useRef } from "react";
import * as THREE from "three";

function OrbitRing({
  radius,
  color,
  speed,
}: {
  radius: number;
  color: string;
  speed: number;
}) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.z += delta * speed;
  });

  return (
    <mesh ref={ref} rotation={[Math.PI / 2.6, 0.2, 0]}>
      <torusGeometry args={[radius, 0.008, 16, 180]} />
      <meshBasicMaterial color={color} transparent opacity={0.5} />
    </mesh>
  );
}

function NodeField() {
  const points = useMemo(() => {
    const arr: [number, number, number][] = [];
    for (let i = 0; i < 56; i += 1) {
      const t = i / 55;
      const phi = Math.acos(1 - 2 * t);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const r = 2.15 + ((i * 0.17) % 1.5);
      arr.push([
        r * Math.sin(phi) * Math.cos(theta),
        r * Math.sin(phi) * Math.sin(theta) * 0.7,
        r * Math.cos(phi),
      ]);
    }
    return arr;
  }, []);

  const group = useRef<THREE.Group>(null);
  useFrame((_, delta) => {
    if (group.current) group.current.rotation.y += delta * 0.06;
  });

  return (
    <group ref={group}>
      {points.map((p, i) => (
        <mesh key={i} position={p}>
          <sphereGeometry args={[0.022 + (i % 3) * 0.01, 8, 8]} />
          <meshBasicMaterial
            color={i % 3 === 0 ? "#d4a35a" : i % 3 === 1 ? "#2dd4bf" : "#5b8fd4"}
            transparent
            opacity={0.7}
          />
        </mesh>
      ))}
    </group>
  );
}

function Core() {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y += delta * 0.12;
  });

  return (
    <Float speed={1.3} rotationIntensity={0.3} floatIntensity={0.55}>
      <Sphere ref={ref} args={[1.05, 64, 64]}>
        <MeshDistortMaterial
          color="#1a2740"
          emissive="#14b8a6"
          emissiveIntensity={0.35}
          roughness={0.25}
          metalness={0.45}
          distort={0.3}
          speed={1.4}
        />
      </Sphere>
      <Sphere args={[1.2, 32, 32]}>
        <meshBasicMaterial color="#5b8fd4" transparent opacity={0.12} wireframe />
      </Sphere>
    </Float>
  );
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.45} />
      <directionalLight position={[4, 3, 2]} intensity={1.1} color="#e8eef7" />
      <pointLight position={[-3, -2, -2]} intensity={0.7} color="#2dd4bf" />
      <pointLight position={[2, 1, -3]} intensity={0.4} color="#d4a35a" />
      <Core />
      <OrbitRing radius={1.7} color="#d4a35a" speed={0.12} />
      <OrbitRing radius={2.15} color="#2dd4bf" speed={-0.08} />
      <OrbitRing radius={2.55} color="#5b8fd4" speed={0.05} />
      <NodeField />
    </>
  );
}

export function HeroScene() {
  return (
    <div className="pointer-events-none absolute inset-0 -z-10 opacity-95">
      <Canvas
        camera={{ position: [0, 0.35, 5.2], fov: 42 }}
        dpr={[1, 1.75]}
        gl={{ antialias: true, alpha: true }}
      >
        <Scene />
      </Canvas>
      <div className="absolute inset-0 bg-gradient-to-b from-ink/50 via-transparent to-ink" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_10%,rgba(7,11,18,0.82)_72%)]" />
    </div>
  );
}
