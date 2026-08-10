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
      <meshBasicMaterial color={color} transparent opacity={0.55} />
    </mesh>
  );
}

function NodeField() {
  const points = useMemo(() => {
    const arr: [number, number, number][] = [];
    for (let i = 0; i < 48; i += 1) {
      const t = i / 47;
      const phi = Math.acos(1 - 2 * t);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const r = 2.2 + ((i * 0.17) % 1.4);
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
    if (group.current) group.current.rotation.y += delta * 0.05;
  });

  return (
    <group ref={group}>
      {points.map((p, i) => (
        <mesh key={i} position={p}>
          <sphereGeometry args={[0.025 + (i % 3) * 0.01, 8, 8]} />
          <meshBasicMaterial
            color={i % 2 === 0 ? "#9A7A3D" : "#2F6F6C"}
            transparent
            opacity={0.75}
          />
        </mesh>
      ))}
    </group>
  );
}

function Core() {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y += delta * 0.15;
  });

  return (
    <Float speed={1.4} rotationIntensity={0.35} floatIntensity={0.6}>
      <Sphere ref={ref} args={[1.05, 64, 64]} scale={1}>
        <MeshDistortMaterial
          color="#d7e4e3"
          emissive="#2F6F6C"
          emissiveIntensity={0.22}
          roughness={0.28}
          metalness={0.35}
          distort={0.28}
          speed={1.5}
        />
      </Sphere>
      <Sphere args={[1.18, 32, 32]}>
        <meshBasicMaterial color="#9A7A3D" transparent opacity={0.14} wireframe />
      </Sphere>
    </Float>
  );
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.7} />
      <directionalLight position={[4, 3, 2]} intensity={1.25} color="#ffffff" />
      <pointLight position={[-3, -2, -2]} intensity={0.55} color="#2F6F6C" />
      <Core />
      <OrbitRing radius={1.7} color="#9A7A3D" speed={0.12} />
      <OrbitRing radius={2.15} color="#2F6F6C" speed={-0.08} />
      <OrbitRing radius={2.55} color="#7a8d93" speed={0.05} />
      <NodeField />
    </>
  );
}

export function HeroScene() {
  return (
    <div className="pointer-events-none absolute inset-0 -z-10 opacity-90">
      <Canvas
        camera={{ position: [0, 0.35, 5.2], fov: 42 }}
        dpr={[1, 1.75]}
        gl={{ antialias: true, alpha: true }}
      >
        <Scene />
      </Canvas>
      <div className="absolute inset-0 bg-gradient-to-b from-ink/40 via-transparent to-ink" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_18%,rgba(243,246,248,0.88)_78%)]" />
    </div>
  );
}
