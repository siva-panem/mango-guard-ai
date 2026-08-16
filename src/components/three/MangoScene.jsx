import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Sparkles, OrbitControls } from "@react-three/drei";

const GREEN = ["#16a34a", "#22c55e", "#4ade80", "#15803d", "#65a30d"];

function MangoTree({ position = [0, 0, 0], scale = 1 }) {
  const canopy = useMemo(
    () =>
      Array.from({ length: 14 }, (_, i) => {
        const angle = (i / 14) * Math.PI * 2 + (i % 3) * 0.4;
        const r = 1.1 + ((i * 7) % 10) / 9;
        return {
          pos: [Math.cos(angle) * r, 2.5 + ((i * 13) % 9) / 10, Math.sin(angle) * r],
          size: 0.9 + ((i * 11) % 7) / 8,
          color: GREEN[i % GREEN.length],
        };
      }),
    []
  );

  const fruits = useMemo(
    () =>
      Array.from({ length: 6 }, (_, i) => {
        const angle = (i / 6) * Math.PI * 2 + 0.5;
        return {
          pos: [Math.cos(angle) * 1.15, 2.15 + ((i * 5) % 6) / 12, Math.sin(angle) * 1.15],
          size: 0.17 + ((i * 3) % 4) / 30,
        };
      }),
    []
  );

  return (
    <group position={position} scale={scale}>
      {/* trunk */}
      <mesh position={[0, 1.1, 0]} castShadow>
        <cylinderGeometry args={[0.16, 0.3, 2.2, 10]} />
        <meshStandardMaterial color="#7c4a21" roughness={0.9} />
      </mesh>
      <mesh position={[0.25, 1.75, 0.12]} rotation={[0.1, 0.6, -0.5]} castShadow>
        <cylinderGeometry args={[0.08, 0.15, 1.1, 8]} />
        <meshStandardMaterial color="#8b5a2b" roughness={0.9} />
      </mesh>
      <mesh position={[-0.22, 1.9, -0.15]} rotation={[-0.1, -0.6, 0.5]} castShadow>
        <cylinderGeometry args={[0.07, 0.13, 1, 8]} />
        <meshStandardMaterial color="#8b5a2b" roughness={0.9} />
      </mesh>

      {/* canopy */}
      {canopy.map((c, i) => (
        <mesh key={i} position={c.pos} scale={c.size} castShadow>
          <icosahedronGeometry args={[1, 0]} />
          <meshStandardMaterial color={c.color} roughness={0.55} flatShading />
        </mesh>
      ))}

      {/* mango fruits */}
      {fruits.map((f, i) => (
        <mesh key={i} position={f.pos} scale={[1, 1.35, 0.9]} castShadow>
          <sphereGeometry args={[f.size, 12, 12]} />
          <meshStandardMaterial color="#fbbf24" roughness={0.35} emissive="#d97706" emissiveIntensity={0.15} />
        </mesh>
      ))}

      {/* ground shadow disc */}
      <mesh position={[0, -0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[2.6, 40]} />
        <meshBasicMaterial color="#052e16" transparent opacity={0.28} />
      </mesh>
    </group>
  );
}

function FloatingLeaf({ position, rotation, color, speed = 1 }) {
  const ref = useRef();
  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime * speed;
    ref.current.position.y = position[1] + Math.sin(t * 0.7 + position[0]) * 0.35;
    ref.current.rotation.z = rotation[2] + Math.sin(t * 0.5) * 0.4;
    ref.current.rotation.x = rotation[0] + Math.cos(t * 0.4) * 0.3;
  });
  return (
    <mesh ref={ref} position={position} rotation={rotation} scale={[1, 1, 0.25]}>
      <sphereGeometry args={[0.16, 8, 8]} />
      <meshStandardMaterial color={color} roughness={0.5} />
    </mesh>
  );
}

function FloatingLeaves() {
  const leaves = useMemo(
    () =>
      Array.from({ length: 10 }, (_, i) => ({
        position: [
          ((i * 13) % 14) - 7,
          1.2 + ((i * 7) % 5),
          ((i * 11) % 10) - 5,
        ],
        rotation: [Math.PI / 2, (i * 31) % 360, 0],
        color: GREEN[i % GREEN.length],
        speed: 0.6 + ((i * 5) % 10) / 10,
      })),
    []
  );
  return (
    <group>
      {leaves.map((l, i) => (
        <Float key={i} speed={2.2} rotationIntensity={0.6} floatIntensity={1.2}>
          <FloatingLeaf {...l} />
        </Float>
      ))}
    </group>
  );
}

export default function MangoScene() {
  return (
    <Canvas
      camera={{ position: [0, 2.2, 7.5], fov: 42 }}
      dpr={[1, 1.75]}
      gl={{ antialias: true, alpha: true }}
      style={{ background: "transparent" }}
    >
      <ambientLight intensity={0.55} />
      <directionalLight position={[5, 8, 4]} intensity={1.5} color="#fff7e6" />
      <pointLight position={[-6, 3, -4]} intensity={0.7} color="#4ade80" />
      <pointLight position={[0, -2, 5]} intensity={0.35} color="#fbbf24" />

      <Float speed={1.4} rotationIntensity={0.35} floatIntensity={0.7}>
        <MangoTree position={[0, -1.4, 0]} scale={1.15} />
      </Float>
      <FloatingLeaves />
      <Sparkles count={45} scale={[12, 6, 8]} size={2.4} speed={0.35} color="#86efac" opacity={0.55} />

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate
        autoRotateSpeed={0.9}
        minPolarAngle={Math.PI / 3.4}
        maxPolarAngle={Math.PI / 2.1}
      />
    </Canvas>
  );
}