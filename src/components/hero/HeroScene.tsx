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
      <meshBasicMaterial color={color} transparent opacity={0.45} />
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
      const r = 2.15 + ((i * 0.17) % 1.4);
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
          <sphereGeometry args={[0.022 + (i % 3) * 0.01, 8, 8]} />
          <meshBasicMaterial
            color={i % 3 === 0 ? "#c47d2a" : i % 3 === 1 ? "#0f8f84" : "#2f6fb5"}
            transparent
            opacity={0.65}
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
          color="#dceaf5"
          emissive="#0f8f84"
          emissiveIntensity={0.22}
          roughness={0.28}
          metalness={0.3}
          distort={0.28}
          speed={1.4}
        />
      </Sphere>
      <Sphere args={[1.2, 32, 32]}>
        <meshBasicMaterial color="#2f6fb5" transparent opacity={0.12} wireframe />
      </Sphere>
    </Float>
  );
}

function Scene() {
  return (
    <>
      <ambientLight intensity={0.75} />
      <directionalLight position={[4, 3, 2]} intensity={1.15} color="#ffffff" />
      <pointLight position={[-3, -2, -2]} intensity={0.55} color="#0f8f84" />
      <pointLight position={[2, 1, -3]} intensity={0.35} color="#c47d2a" />
      <Core />
      <OrbitRing radius={1.7} color="#c47d2a" speed={0.12} />
      <OrbitRing radius={2.15} color="#0f8f84" speed={-0.08} />
      <OrbitRing radius={2.55} color="#2f6fb5" speed={0.05} />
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
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_18%,rgba(245,249,252,0.88)_78%)]" />
    </div>
  );
}
