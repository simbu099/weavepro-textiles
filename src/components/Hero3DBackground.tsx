import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function SilkRibbonWave({
  pointer,
  color,
  yOffset,
  speed,
  zOffset,
  opacity,
}: {
  pointer: { x: number; y: number };
  color: string;
  yOffset: number;
  speed: number;
  zOffset: number;
  opacity: number;
}) {
  const meshRef = useRef<THREE.Mesh>(null);

  const { geometry, basePositions } = useMemo(() => {
    const geo = new THREE.PlaneGeometry(24, 5.5, 96, 20);
    const pos = geo.attributes.position as THREE.BufferAttribute;
    const base = new Float32Array(pos.array.length);
    base.set(pos.array);
    return { geometry: geo, basePositions: base };
  }, []);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime() * speed;
    const pos = geometry.attributes.position as THREE.BufferAttribute;

    for (let i = 0; i < pos.count; i++) {
      const ix = i * 3;
      const x = basePositions[ix];
      const y = basePositions[ix + 1];

      const wave =
        Math.sin(x * 0.35 + t) * 0.9 +
        Math.cos(y * 0.7 - t * 0.8) * 0.4 +
        Math.sin((x - y) * 0.22 + t * 0.5) * 0.35;

      pos.array[ix + 2] = wave;
    }
    pos.needsUpdate = true;
    geometry.computeVertexNormals();

    if (meshRef.current) {
      meshRef.current.rotation.x = -0.65 + pointer.y * 0.1;
      meshRef.current.rotation.z = -0.14 + pointer.x * 0.06;
      meshRef.current.position.y = yOffset + pointer.y * 0.25;
      meshRef.current.position.x = pointer.x * 0.35;
    }
  });

  return (
    <mesh ref={meshRef} geometry={geometry} position={[0, yOffset, zOffset]}>
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={0.35}
        roughness={0.32}
        metalness={0.55}
        wireframe={false}
        transparent
        opacity={opacity}
        side={THREE.DoubleSide}
      />
    </mesh>
  );
}

function FiberParticles({ pointer }: { pointer: { x: number; y: number } }) {
  const pointsRef = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const count = 220;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 20;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 10;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 8;
    }
    return arr;
  }, []);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
    if (pointsRef.current) {
      pointsRef.current.rotation.y = t * 0.03 + pointer.x * 0.12;
      pointsRef.current.rotation.x = Math.sin(t * 0.15) * 0.05 + pointer.y * 0.08;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.07}
        color="#C4B5FD"
        transparent
        opacity={0.75}
        sizeAttenuation
      />
    </points>
  );
}

export default function Hero3DBackground() {
  const [pointer, setPointer] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      setPointer({
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: (e.clientY / window.innerHeight) * 2 - 1,
      });
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  return (
    <div className="pointer-events-none absolute inset-0">
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 0.4, 8.5], fov: 45 }}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.75} color="#EDE9FE" />
        <directionalLight position={[6, 6, 5]} intensity={1.6} color="#A78BFA" />
        <pointLight position={[-6, -1, 4]} intensity={1.3} color="#38BDF8" />

        <SilkRibbonWave
          pointer={pointer}
          color="#6D28D9"
          yOffset={-1.8}
          speed={0.55}
          zOffset={-2}
          opacity={0.32}
        />
        <SilkRibbonWave
          pointer={pointer}
          color="#38BDF8"
          yOffset={-2.5}
          speed={0.38}
          zOffset={-3.5}
          opacity={0.18}
        />
        <FiberParticles pointer={pointer} />
      </Canvas>
    </div>
  );
}