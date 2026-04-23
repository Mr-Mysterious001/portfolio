import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sphere, MeshDistortMaterial, MeshTransmissionMaterial } from '@react-three/drei';
import * as THREE from 'three';

/* ── Central glowing orb ── */
function CentralOrb() {
  const ref = useRef();
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = state.clock.elapsedTime * 0.15;
      ref.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.1) * 0.2;
    }
  });
  return (
    <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.8}>
      <Sphere ref={ref} args={[1.2, 64, 64]} position={[0, 0, 0]}>
        <MeshDistortMaterial
          color="#7c3aed"
          emissive="#7c3aed"
          emissiveIntensity={0.6}
          roughness={0.15}
          metalness={0.9}
          distort={0.45}
          speed={1.8}
          transparent
          opacity={0.85}
        />
      </Sphere>
    </Float>
  );
}

/* ── Orbiting ring ── */
function OrbitRing({ radius, speed, color, thickness = 0.015 }) {
  const ref = useRef();
  const curve = useMemo(() => {
    const pts = [];
    for (let i = 0; i <= 128; i++) {
      const angle = (i / 128) * Math.PI * 2;
      pts.push(new THREE.Vector3(Math.cos(angle) * radius, 0, Math.sin(angle) * radius));
    }
    return new THREE.CatmullRomCurve3(pts, true);
  }, [radius]);

  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.x = Math.PI * 0.35 + Math.sin(state.clock.elapsedTime * speed * 0.5) * 0.1;
      ref.current.rotation.y = state.clock.elapsedTime * speed;
    }
  });

  return (
    <group ref={ref}>
      <mesh>
        <tubeGeometry args={[curve, 128, thickness, 8, true]} />
        <meshBasicMaterial color={color} transparent opacity={0.5} />
      </mesh>
    </group>
  );
}

/* ── Floating node with glow ── */
function GlowNode({ position, color, size = 0.12 }) {
  const ref = useRef();
  useFrame((state) => {
    if (ref.current) {
      ref.current.position.y = position[1] + Math.sin(state.clock.elapsedTime * 0.8 + position[0] * 2) * 0.15;
    }
  });
  return (
    <group ref={ref} position={position}>
      {/* Core */}
      <Sphere args={[size, 16, 16]}>
        <meshBasicMaterial color={color} />
      </Sphere>
      {/* Glow */}
      <Sphere args={[size * 2.5, 16, 16]}>
        <meshBasicMaterial color={color} transparent opacity={0.08} />
      </Sphere>
    </group>
  );
}

/* ── Connection lines between nodes ── */
function Connections({ nodes }) {
  const ref = useRef();
  const lines = useMemo(() => {
    const result = [];
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const d = Math.hypot(
          nodes[i][0] - nodes[j][0],
          nodes[i][1] - nodes[j][1],
          nodes[i][2] - nodes[j][2]
        );
        if (d < 3.5) {
          result.push({ from: nodes[i], to: nodes[j], opacity: Math.max(0.06, 0.25 - d * 0.05) });
        }
      }
    }
    return result;
  }, [nodes]);

  useFrame((state) => {
    if (ref.current) ref.current.rotation.y = state.clock.elapsedTime * 0.03;
  });

  return (
    <group ref={ref}>
      {lines.map((line, i) => {
        const points = [new THREE.Vector3(...line.from), new THREE.Vector3(...line.to)];
        const geo = new THREE.BufferGeometry().setFromPoints(points);
        return (
          <line key={i} geometry={geo}>
            <lineBasicMaterial color="#8b5cf6" transparent opacity={line.opacity} />
          </line>
        );
      })}
    </group>
  );
}

/* ── Background particle field ── */
function ParticleField({ count = 200 }) {
  const ref = useRef();
  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 20;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 20;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 15;
    }
    return pos;
  }, [count]);

  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.y = state.clock.elapsedTime * 0.015;
      ref.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.01) * 0.05;
    }
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial color="#06b6d4" size={0.04} transparent opacity={0.6} sizeAttenuation />
    </points>
  );
}

/* ── Grid floor ── */
function GridFloor() {
  return (
    <gridHelper
      args={[30, 30, '#1e1b4b', '#1e1b4b']}
      position={[0, -3, 0]}
      rotation={[0, 0, 0]}
    />
  );
}

/* ── Main scene composition ── */
function Scene() {
  const nodePositions = useMemo(() => [
    [2, 1.2, -1], [-2, 0.8, 0.8], [1.5, -1, 1],
    [-1.5, -0.8, -1.2], [0.8, 1.8, 0.5], [-0.5, -1.5, 0.8],
    [2.5, 0, 0.3], [-2.2, 1.5, -0.5], [0, 2, -1],
    [1, -0.5, -2], [-1, 0.3, 2], [0.3, -2, -0.5],
    [2.8, -1.2, -0.8], [-2.8, -0.3, 0.5], [1.8, 0.5, 1.8],
  ], []);

  const nodeColors = ['#8b5cf6', '#06b6d4', '#ec4899', '#a855f7', '#22d3ee', '#f472b6', '#8b5cf6', '#06b6d4', '#ec4899', '#a855f7', '#22d3ee', '#f472b6', '#8b5cf6', '#06b6d4', '#ec4899'];

  return (
    <>
      <ambientLight intensity={0.15} />
      <pointLight position={[5, 5, 5]} intensity={1.2} color="#8b5cf6" distance={20} />
      <pointLight position={[-5, -3, -5]} intensity={0.8} color="#06b6d4" distance={20} />
      <pointLight position={[0, 3, 3]} intensity={0.6} color="#ec4899" distance={15} />
      <spotLight position={[0, 8, 0]} angle={0.5} penumbra={1} intensity={0.4} color="#7c3aed" />

      <CentralOrb />

      <OrbitRing radius={2} speed={0.3} color="#8b5cf6" thickness={0.012} />
      <OrbitRing radius={2.8} speed={-0.2} color="#06b6d4" thickness={0.008} />
      <OrbitRing radius={3.5} speed={0.15} color="#ec4899" thickness={0.006} />

      {nodePositions.map((pos, i) => (
        <GlowNode key={i} position={pos} color={nodeColors[i]} size={0.08 + Math.random() * 0.06} />
      ))}

      <Connections nodes={nodePositions} />
      <ParticleField count={250} />
      <GridFloor />
    </>
  );
}

export default function HeroScene() {
  return (
    <div className="absolute inset-0" style={{ zIndex: 0 }}>
      <Canvas
        camera={{ position: [0, 0.5, 6], fov: 55 }}
        dpr={[1, 2]}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
      >
        <Scene />
      </Canvas>
    </div>
  );
}
