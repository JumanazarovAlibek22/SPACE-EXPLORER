import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Stars } from '@react-three/drei';
import * as THREE from 'three';
import { getPlanetTexture, getEarthCloudsTexture } from './proceduralTextures';
import ErrorBoundary from '../components/ErrorBoundary';

function EarthGlobe() {
  const groupRef = useRef();
  const earthRef = useRef();
  const cloudsRef = useRef();

  const earthTex = useMemo(() => getPlanetTexture('earth'), []);
  const cloudsTex = useMemo(() => getEarthCloudsTexture(), []);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    if (earthRef.current) earthRef.current.rotation.y += dt * 0.1;
    if (cloudsRef.current) cloudsRef.current.rotation.y += dt * 0.135;
    if (groupRef.current) {
      groupRef.current.rotation.z = THREE.MathUtils.degToRad(18);
    }
  });

  return (
    <group ref={groupRef} position={[2.2, -0.2, 0]} scale={2.6}>
      {/* Core Earth */}
      <mesh ref={earthRef}>
        <sphereGeometry args={[1, 64, 64]} />
        <meshStandardMaterial
          map={earthTex}
          roughness={0.62}
          metalness={0.08}
        />
      </mesh>

      {/* Cloud Layer */}
      <mesh ref={cloudsRef}>
        <sphereGeometry args={[1.018, 48, 48]} />
        <meshStandardMaterial
          map={cloudsTex}
          transparent
          opacity={0.78}
          depthWrite={false}
          roughness={0.9}
        />
      </mesh>

      {/* Inner Atmospheric Glow */}
      <mesh>
        <sphereGeometry args={[1.055, 48, 48]} />
        <meshBasicMaterial
          color="#38BDF8"
          transparent
          opacity={0.18}
          side={THREE.BackSide}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>

      {/* Outer Atmospheric Halo */}
      <mesh>
        <sphereGeometry args={[1.15, 48, 48]} />
        <meshBasicMaterial
          color="#00D4FF"
          transparent
          opacity={0.09}
          side={THREE.BackSide}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}

function CosmicDust() {
  const pointsRef = useRef();
  const positions = useMemo(() => {
    const count = 420;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 26;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 16;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 14 - 2;
    }
    return arr;
  }, []);

  useFrame((state) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y = state.clock.elapsedTime * 0.012;
      pointsRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.02) * 0.04;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        color="#38BDF8"
        size={0.045}
        transparent
        opacity={0.55}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
}

export default function HeroEarthScene() {
  return (
    <ErrorBoundary fallback={null}>
      <Canvas
        camera={{ position: [0, 0.2, 7.6], fov: 44 }}
        dpr={[1, 1.8]}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        className="h-full w-full"
      >
        <ambientLight intensity={0.28} color="#93C5FD" />
        <directionalLight position={[-6, 3.5, 5]} intensity={2.4} color="#F8FAFC" />
        <directionalLight position={[6, -2, -4]} intensity={0.65} color="#38BDF8" />
        <Stars radius={80} depth={40} count={2600} factor={3.6} saturation={0.3} fade speed={0.5} />
        <CosmicDust />
        <EarthGlobe />
      </Canvas>
    </ErrorBoundary>
  );
}
