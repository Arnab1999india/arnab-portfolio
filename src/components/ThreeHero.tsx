// src/components/ThreeHero.tsx
import { useEffect, useMemo, useRef, useState, type FC } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  Environment,
  OrbitControls,
  RenderTexture,
  Text,
} from "@react-three/drei";
import { EffectComposer, Bloom } from "@react-three/postprocessing";
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/* ── Star Field ─────────────────────────────────────────────────────────────── */
const StarField: FC = () => {
  const ref = useRef<THREE.Points>(null);

  const geometry = useMemo(() => {
    const count = 1400;
    const geo = new THREE.BufferGeometry();
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    const palette = [
      new THREE.Color("#38bdf8"),
      new THREE.Color("#818cf8"),
      new THREE.Color("#ffffff"),
      new THREE.Color("#22c55e"),
    ];

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 28;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 28;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 28 - 4;

      const c = palette[Math.floor(Math.random() * palette.length)];
      colors[i * 3] = c.r;
      colors[i * 3 + 1] = c.g;
      colors[i * 3 + 2] = c.b;
    }

    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geo.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    return geo;
  }, []);

  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = clock.getElapsedTime();
    ref.current.rotation.y = t * 0.014;
    ref.current.rotation.x = t * 0.005;
  });

  return (
    <points ref={ref} geometry={geometry}>
      <pointsMaterial
        size={0.028}
        vertexColors
        sizeAttenuation
        transparent
        opacity={0.65}
      />
    </points>
  );
};

/* ── Screen Terminal (inside RenderTexture) ─────────────────────────────────── */
const ScreenTerminal: FC = () => {
  const lines = [
    "$ initializing portfolio.exe",
    "",
    "> NAME   : Arnab Adak",
    "> ROLE   : Software Developer",
    "> STACK  : Node · React · NestJS",
    "> STATUS : READY ✓",
  ];
  const [lineCount, setLineCount] = useState(0);
  const [cursorOn, setCursorOn] = useState(true);

  useEffect(() => {
    const lineTimer = setInterval(() => {
      setLineCount((n) => {
        if (n < lines.length) return n + 1;
        clearInterval(lineTimer);
        return n;
      });
    }, 600);

    const cursorTimer = setInterval(() => setCursorOn((v) => !v), 520);

    return () => {
      clearInterval(lineTimer);
      clearInterval(cursorTimer);
    };
  }, []);

  const display = lines
    .slice(0, lineCount)
    .join("\n")
    .concat(cursorOn ? "_" : " ");

  return (
    <Text
      fontSize={0.28}
      maxWidth={7}
      lineHeight={1.7}
      anchorX="left"
      anchorY="top"
      position={[-3.4, 1.9, 0]}
      color="#38bdf8"
    >
      {display}
    </Text>
  );
};

/* ── Floating diamond node ───────────────────────────────────────────────────── */
const FloatingNode: FC<{
  position: [number, number, number];
  color?: string;
  size?: number;
  phase?: number;
}> = ({ position, color = "#38bdf8", size = 0.14, phase = 0 }) => {
  const ref = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = clock.getElapsedTime() + phase;
    ref.current.position.y = position[1] + Math.sin(t * 1.8) * 0.18;
    ref.current.position.x = position[0] + Math.cos(t * 1.3) * 0.09;
    ref.current.rotation.y = t * 1.4;
    ref.current.rotation.x = t * 0.7;
  });

  return (
    <mesh ref={ref} position={position}>
      <octahedronGeometry args={[size, 0]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={1.4}
        metalness={0.5}
        roughness={0.12}
      />
    </mesh>
  );
};

/* ── Spinning orbit ring ─────────────────────────────────────────────────────── */
const OrbitRing: FC<{
  radius: number;
  color: string;
  phase: number;
  tiltX?: number;
  tiltZ?: number;
  speed?: number;
}> = ({ radius, color, phase, tiltX = 0.4, tiltZ = 0, speed = 0.3 }) => {
  const ref = useRef<THREE.Mesh>(null);

  useFrame(({ clock }) => {
    if (!ref.current) return;
    ref.current.rotation.z = clock.getElapsedTime() * speed + phase;
  });

  return (
    <mesh ref={ref} rotation={[Math.PI / 2 + tiltX, 0, tiltZ]}>
      <torusGeometry args={[radius, 0.009, 12, 80]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={1.0}
        transparent
        opacity={0.55}
      />
    </mesh>
  );
};

/* ── Hero Rig — two groups to separate GSAP (scroll) from mouse tracking ─────── */
const HeroRig: FC = () => {
  // Outer group: GSAP controls position + rotation on scroll
  const scrollGroupRef = useRef<THREE.Group>(null);
  // Inner group: mouse-follow lerps rotation
  const mouseGroupRef = useRef<THREE.Group>(null);
  const mouseRef = useRef({ x: 0, y: 0 });

  // Mouse tracking
  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      mouseRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouseRef.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  // Mouse lerp on inner group only (doesn't conflict with GSAP)
  useFrame((_, delta) => {
    const g = mouseGroupRef.current;
    if (!g) return;
    g.rotation.y = THREE.MathUtils.lerp(
      g.rotation.y,
      mouseRef.current.x * 0.3,
      2.5 * delta,
    );
    g.rotation.x = THREE.MathUtils.lerp(
      g.rotation.x,
      -mouseRef.current.y * 0.15,
      2.5 * delta,
    );
  });

  // GSAP scroll animation on outer group
  useEffect(() => {
    const scrollRoot = document.getElementById("scroll-root");
    if (!scrollGroupRef.current || !scrollRoot) return;

    const hero = scrollGroupRef.current;
    hero.position.set(0, 0, 0);
    hero.rotation.set(-0.1, 0.3, 0);
    hero.scale.setScalar(1);

    const ctx = gsap.context(() => {
      gsap.to(hero.position, {
        z: -2,
        x: 1,
        y: -0.4,
        scrollTrigger: {
          trigger: scrollRoot,
          start: "top top",
          end: "+=1500",
          scrub: 1.5,
        },
      });
      gsap.to(hero.rotation, {
        y: 1.8,
        x: -0.05,
        scrollTrigger: {
          trigger: scrollRoot,
          start: "top top",
          end: "+=1500",
          scrub: 1.5,
        },
      });
      gsap.to(hero.scale, {
        x: 0.65,
        y: 0.65,
        z: 0.65,
        scrollTrigger: {
          trigger: scrollRoot,
          start: "top top",
          end: "+=1500",
          scrub: 1,
        },
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <group ref={scrollGroupRef} rotation={[-0.1, 0.3, 0]}>
      <group ref={mouseGroupRef}>
        {/* ── Device base ── */}
        <mesh position={[0, -0.24, 0]}>
          <boxGeometry args={[3.3, 0.09, 2.1]} />
          <meshStandardMaterial
            color="#06091a"
            metalness={0.75}
            roughness={0.2}
          />
        </mesh>

        {/* ── Border bezel ── */}
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[3.0, 1.85, 0.055]} />
          <meshStandardMaterial
            color="#030810"
            metalness={0.88}
            roughness={0.14}
            emissive="#050e20"
            emissiveIntensity={0.8}
          />
        </mesh>

        {/* ── Screen surface with RenderTexture ── */}
        <mesh position={[0, 0, 0.065]}>
          <planeGeometry args={[2.65, 1.55]} />
          <meshStandardMaterial toneMapped={false}>
            <RenderTexture attach="map" anisotropy={8}>
              <color attach="background" args={["#00060f"]} />
              <ambientLight intensity={0.5} />
              <ScreenTerminal />
            </RenderTexture>
          </meshStandardMaterial>
        </mesh>

        {/* ── Neon edge strips ── */}
        {/* Left */}
        <mesh position={[-1.52, 0, 0]}>
          <boxGeometry args={[0.035, 1.85, 0.035]} />
          <meshStandardMaterial
            color="#38bdf8"
            emissive="#38bdf8"
            emissiveIntensity={2.5}
          />
        </mesh>
        {/* Right */}
        <mesh position={[1.52, 0, 0]}>
          <boxGeometry args={[0.035, 1.85, 0.035]} />
          <meshStandardMaterial
            color="#38bdf8"
            emissive="#38bdf8"
            emissiveIntensity={2.5}
          />
        </mesh>
        {/* Top */}
        <mesh position={[0, 0.94, 0]}>
          <boxGeometry args={[3.0, 0.035, 0.035]} />
          <meshStandardMaterial
            color="#818cf8"
            emissive="#818cf8"
            emissiveIntensity={2.2}
          />
        </mesh>
        {/* Bottom */}
        <mesh position={[0, -0.94, 0]}>
          <boxGeometry args={[3.0, 0.035, 0.035]} />
          <meshStandardMaterial
            color="#22c55e"
            emissive="#22c55e"
            emissiveIntensity={2.2}
          />
        </mesh>

        {/* ── Corner accent dots ── */}
        {(
          [
            [-1.52, 0.94],
            [1.52, 0.94],
            [-1.52, -0.94],
            [1.52, -0.94],
          ] as [number, number][]
        ).map(([x, y], i) => (
          <mesh key={i} position={[x, y, 0]}>
            <sphereGeometry args={[0.04, 12, 12]} />
            <meshStandardMaterial
              color="#38bdf8"
              emissive="#38bdf8"
              emissiveIntensity={3}
            />
          </mesh>
        ))}

        {/* ── Floating diamond nodes ── */}
        <FloatingNode
          position={[-1.6, 1.1, 0.6]}
          color="#38bdf8"
          size={0.14}
          phase={0}
        />
        <FloatingNode
          position={[1.7, 0.6, 0.5]}
          color="#22c55e"
          size={0.13}
          phase={0.9}
        />
        <FloatingNode
          position={[0.4, 1.4, -0.3]}
          color="#f97316"
          size={0.12}
          phase={1.8}
        />
        <FloatingNode
          position={[-1.1, -0.6, -0.6]}
          color="#a855f7"
          size={0.12}
          phase={2.7}
        />
        <FloatingNode
          position={[1.3, -0.9, 0.7]}
          color="#f43f5e"
          size={0.11}
          phase={3.6}
        />
        <FloatingNode
          position={[-0.2, -1.2, 0.3]}
          color="#818cf8"
          size={0.1}
          phase={4.5}
        />

        {/* ── Orbit rings ── */}
        <OrbitRing
          radius={2.3}
          color="#38bdf8"
          phase={0}
          tiltX={0.35}
          tiltZ={0.1}
          speed={0.25}
        />
        <OrbitRing
          radius={2.9}
          color="#22c55e"
          phase={Math.PI}
          tiltX={-0.55}
          tiltZ={0.2}
          speed={0.18}
        />
        <OrbitRing
          radius={3.5}
          color="#a855f7"
          phase={Math.PI / 2}
          tiltX={0.7}
          tiltZ={-0.15}
          speed={0.12}
        />
      </group>
    </group>
  );
};

/* ── Camera scroll animation ─────────────────────────────────────────────────── */
const CameraRig: FC = () => {
  const { camera } = useThree();

  useEffect(() => {
    const scrollRoot = document.getElementById("scroll-root");
    if (!scrollRoot) return;

    const ctx = gsap.context(() => {
      gsap.to(camera.position, {
        x: 1.2,
        y: 2.0,
        z: 6.0,
        scrollTrigger: {
          trigger: scrollRoot,
          start: "top top",
          end: "+=1500",
          scrub: 2,
        },
        onUpdate: () => camera.lookAt(0, 0, 0),
      });
    });

    return () => ctx.revert();
  }, [camera]);

  return null;
};

/* ── Scene ───────────────────────────────────────────────────────────────────── */
const Scene: FC = () => (
  <>
    <color attach="background" args={["#020617"]} />
    <fog attach="fog" args={["#020617", 12, 30]} />

    <ambientLight intensity={0.15} />
    <pointLight
      position={[5, 4, 3]}
      intensity={2}
      color="#38bdf8"
      distance={20}
    />
    <pointLight
      position={[-5, -3, 2]}
      intensity={1}
      color="#22c55e"
      distance={18}
    />
    <pointLight
      position={[0, 6, -4]}
      intensity={0.7}
      color="#a855f7"
      distance={20}
    />
    <pointLight
      position={[0, -4, 4]}
      intensity={0.4}
      color="#f97316"
      distance={15}
    />

    <Environment preset="city" />
    <StarField />
    <HeroRig />

    <CameraRig />

    <OrbitControls enableZoom={false} enablePan={false} enableRotate={false} />

    <EffectComposer>
      <Bloom
        luminanceThreshold={0.2}
        luminanceSmoothing={0.85}
        intensity={1.5}
        mipmapBlur
      />
    </EffectComposer>
  </>
);

/* ── Exported component ──────────────────────────────────────────────────────── */
const ThreeHero: FC = () => (
  <Canvas
    style={{ position: "fixed", inset: 0, zIndex: -1 }}
    camera={{ position: [0, 1.5, 4.8], fov: 36 }}
    gl={{ antialias: true, alpha: false }}
    dpr={[1, 2]}
  >
    <Scene />
  </Canvas>
);

export default ThreeHero;
