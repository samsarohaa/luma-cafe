"use client";

import { Float } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { useRef } from "react";

const beans = [
  { position: [-2.1, 1.3, 0] as [number, number, number], rotation: [0.2, 0.6, 0.4] as [number, number, number], scale: 0.9 },
  { position: [1.9, 1.1, -0.4] as [number, number, number], rotation: [0.8, -0.5, 0.2] as [number, number, number], scale: 0.6 },
  { position: [2.4, -0.75, 0.3] as [number, number, number], rotation: [0.4, 0.8, 0.8] as [number, number, number], scale: 0.82 },
  { position: [-1.5, -1.2, -0.7] as [number, number, number], rotation: [0.7, 0.3, 1.2] as [number, number, number], scale: 0.52 },
];

function CoffeeBean({
  position,
  rotation,
  scale,
}: {
  position: [number, number, number];
  rotation: [number, number, number];
  scale: number;
}) {
  const ref = useRef<any>(null);

  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.z += delta * 0.23;
  });

  return (
    <Float speed={1.2} rotationIntensity={0.42} floatIntensity={0.55}>
      <mesh ref={ref} position={position} rotation={rotation} scale={[scale, scale * 0.66, scale * 0.43]}>
        <sphereGeometry args={[0.48, 32, 32]} />
        <meshStandardMaterial color="#4a2517" roughness={0.53} metalness={0.1} />
        <mesh position={[0, 0, 0.95]} scale={[0.16, 0.84, 0.14]}>
          <sphereGeometry args={[0.48, 18, 18]} />
          <meshStandardMaterial color="#1f0d08" roughness={0.7} />
        </mesh>
      </mesh>
    </Float>
  );
}

export function CoffeeBeansScene() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 hidden opacity-75 lg:block">
      <Canvas dpr={[1, 1.35]} camera={{ position: [0, 0, 5], fov: 45 }} gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}>
        <ambientLight intensity={1.1} />
        <directionalLight position={[3, 2, 4]} intensity={2.8} color="#f4cf8b" />
        <pointLight position={[-2, -1, 2]} intensity={1.2} color="#a96139" />
        {beans.map((bean, index) => <CoffeeBean key={index} {...bean} />)}
      </Canvas>
    </div>
  );
}
