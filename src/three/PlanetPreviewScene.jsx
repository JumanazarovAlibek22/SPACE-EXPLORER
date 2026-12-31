import { useRef, useMemo, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Stars } from '@react-three/drei';
import * as THREE from 'three';
import {
  getPlanetTexture,
  getEarthCloudsTexture,
  getRingTexture,
} from './proceduralTextures';
import ErrorBoundary from '../components/ErrorBoundary';

function SinglePlanet({ planet }) {
  const meshRef = useRef();
  const cloudsRef = useRef();

  const tex = useMemo(() => getPlanetTexture(planet.id), [planet.id]);
  const cloudsTex = useMemo(() => (planet.id === 'earth' ? getEarthCloudsTexture() : null), [planet.id]);
  const ringTex = useMemo(
    () => (planet.hasRings ? getRingTexture(Boolean(planet.ringFaint)) : null),
    [planet.hasRings, planet.ringFaint]
  );

  const ringGeometry = useMemo(() => {
    if (!planet.hasRings) return null;
    const inner = planet.ringFaint ? 2.15 : 2.1;
    const outer = planet.ringFaint ? 2.75 : 3.65;
    const geo = new THREE.RingGeometry(inner, outer, 96);
    const pos = geo.attributes.position;
    const uv = geo.attributes.uv;
    for (let i = 0; i < pos.count; i++) {
      const vx = pos.getX(i);
      const vy = pos.getY(i);
      const dist = Math.sqrt(vx * vx + vy * vy);
      uv.setXY(i, (dist - inner) / (outer - inner), 0.5);
    }
    return geo;
  }, [planet.hasRings, planet.ringFaint]);

  useEffect(() => {
    return () => {
      if (ringGeometry) ringGeometry.dispose();
    };
  }, [ringGeometry]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    if (meshRef.current) meshRef.current.rotation.y += dt * 0.22;
    if (cloudsRef.current) cloudsRef.current.rotation.y += dt * 0.28;
  });

  const tilt = THREE.MathUtils.degToRad(Math.min(Math.max(planet.tilt || 0, -35), 35));

  return (
    <group rotation={[0, 0, tilt]}>
      <mesh ref={meshRef}>
        <sphereGeometry args={[1.65, 64, 64]} />
        <meshStandardMaterial map={tex} roughness={0.68} metalness={0.06} />
      </mesh>

      {cloudsTex && (
        <mesh ref={cloudsRef}>
          <sphereGeometry args={[1.685, 48, 48]} />
          <meshStandardMaterial map={cloudsTex} transparent opacity={0.76} depthWrite={false} />
        </mesh>
      )}

      <mesh>
        <sphereGeometry args={[1.76, 48, 48]} />
        <meshBasicMaterial
          color={planet.accentColor}
          transparent
          opacity={0.14}
          side={THREE.BackSide}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>

      {planet.hasRings && ringGeometry && ringTex && (
        <mesh geometry={ringGeometry} rotation={[-Math.PI / 2, 0, 0]}>
          <meshStandardMaterial
            map={ringTex}
            transparent
            opacity={planet.ringFaint ? 0.55 : 0.92}
            side={THREE.DoubleSide}
            depthWrite={false}
          />
        </mesh>
      )}
    </group>
  );
}

export default function PlanetPreviewScene({ planet }) {
  return (
    <ErrorBoundary
      fallback={
        <div className="flex h-full w-full items-center justify-center bg-[#080D1B]">
          <img src={planet.image} alt={planet.name} className="h-full w-full object-cover rounded-2xl" />
        </div>
      }
    >
      <Canvas
        camera={{ position: [0, 1.3, planet.hasRings ? 7.2 : 5.4], fov: 42 }}
        dpr={[1, 1.8]}
        gl={{ antialias: true, alpha: true }}
        className="h-full w-full"
      >
        <ambientLight intensity={0.35} color="#B8D4FA" />
        <directionalLight position={[5, 4, 5]} intensity={2.2} color="#FFF8EC" />
        <directionalLight position={[-5, -2, -4]} intensity={0.6} color={planet.accentColor} />
        <Stars radius={60} depth={30} count={1400} factor={2.8} fade speed={0.2} />
        <SinglePlanet planet={planet} />
        <OrbitControls enablePan={false} minDistance={3.2} maxDistance={11} autoRotate={false} />
      </Canvas>
    </ErrorBoundary>
  );
}
