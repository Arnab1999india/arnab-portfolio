import React, { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Html } from "@react-three/drei";
import * as THREE from "three";

interface TechOrbProps {
  label: string;
  color?: string;
  position: [number, number, number];
  size?: number;
}

const TechOrb: React.FC<TechOrbProps> = ({
  label,
  color = "#38bdf8",
  position,
  size = 0.38,
}) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (meshRef.current) {
      meshRef.current.rotation.y = t * 0.5;
      meshRef.current.rotation.x = t * 0.25;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z = t * 0.4;
    }
  });

  return (
    <Float speed={2.5} rotationIntensity={0.3} floatIntensity={1.0}>
      <group position={position}>
        {/* Orbit ring */}
        <mesh ref={ringRef} rotation={[Math.PI / 2.5, 0, 0]}>
          <torusGeometry args={[size * 1.6, 0.006, 8, 60]} />
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={0.8}
            transparent
            opacity={0.4}
          />
        </mesh>

        {/* Sphere */}
        <mesh ref={meshRef}>
          <icosahedronGeometry args={[size, 1]} />
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={0.6}
            metalness={0.4}
            roughness={0.15}
          />
        </mesh>

        {/* Label */}
        <Html distanceFactor={6} position={[0, size * 2.2, 0]} center>
          <div
            style={{
              padding: "3px 10px",
              borderRadius: "9999px",
              background: "rgba(2, 6, 23, 0.9)",
              border: `1px solid ${color}60`,
              color: color,
              fontSize: "9px",
              fontFamily: "monospace",
              fontWeight: 600,
              whiteSpace: "nowrap",
              userSelect: "none",
              boxShadow: `0 0 10px ${color}30`,
            }}
          >
            {label}
          </div>
        </Html>
      </group>
    </Float>
  );
};

/* Central hub orb */
const HubOrb: React.FC = () => {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (!meshRef.current) return;
    const t = clock.getElapsedTime();
    meshRef.current.rotation.y = t * 0.2;
    meshRef.current.rotation.x = t * 0.1;
  });

  return (
    <group>
      {/* Outer glow ring */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.6, 0.012, 8, 80]} />
        <meshStandardMaterial
          color="#38bdf8"
          emissive="#38bdf8"
          emissiveIntensity={1.2}
          transparent
          opacity={0.35}
        />
      </mesh>

      <mesh ref={meshRef}>
        <icosahedronGeometry args={[0.22, 2]} />
        <meshStandardMaterial
          color="#38bdf8"
          emissive="#38bdf8"
          emissiveIntensity={1.0}
          metalness={0.6}
          roughness={0.1}
          wireframe={false}
        />
      </mesh>
    </group>
  );
};

const TechSceneInner: React.FC = () => (
  <>
    <color attach="background" args={["#020617"]} />
    <ambientLight intensity={0.3} />
    <pointLight position={[3, 4, 3]} intensity={1.5} color="#38bdf8" />
    <pointLight position={[-3, -2, 2]} intensity={0.8} color="#22c55e" />
    <pointLight position={[0, 4, -2]} intensity={0.5} color="#a855f7" />

    <HubOrb />
    <TechOrb label="React" position={[-1.3, 0.3, 0]} color="#38bdf8" />
    <TechOrb label="Node.js" position={[1.2, 0.4, -0.4]} color="#22c55e" />
    <TechOrb label="NestJS" position={[0.1, -0.5, 0.7]} color="#f97316" size={0.33} />
    <TechOrb label="PostgreSQL" position={[1.35, -0.65, 0.5]} color="#0ea5e9" size={0.3} />
    <TechOrb label="Angular" position={[-1.45, -0.6, -0.4]} color="#f43f5e" size={0.32} />
    <TechOrb label="Python" position={[-0.3, 0.85, -0.6]} color="#a855f7" size={0.29} />
  </>
);

const PortfolioTechScene: React.FC = () => (
  <div
    className="relative w-full h-72 md:h-full rounded-3xl overflow-hidden"
    style={{
      background: "rgba(2, 6, 23, 0.85)",
      border: "1px solid rgba(56, 189, 248, 0.12)",
      boxShadow: "0 8px 32px rgba(0, 0, 0, 0.55), inset 0 1px 0 rgba(255,255,255,0.04)",
      minHeight: "280px",
    }}
  >
    {/* Corner decoration */}
    <div
      className="absolute top-3 left-3 text-[10px] font-mono px-2 py-0.5 rounded-full"
      style={{
        background: "rgba(56, 189, 248, 0.1)",
        border: "1px solid rgba(56, 189, 248, 0.3)",
        color: "#38bdf8",
        zIndex: 10,
      }}
    >
      tech stack
    </div>

    <Canvas
      camera={{ position: [0, 0.5, 4.5], fov: 42 }}
      gl={{ antialias: true, alpha: true }}
    >
      <TechSceneInner />
    </Canvas>
  </div>
);

export default PortfolioTechScene;
