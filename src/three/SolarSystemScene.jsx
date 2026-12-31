import { useRef, useMemo, useEffect, forwardRef, useImperativeHandle } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls, Stars, Html } from '@react-three/drei';
import * as THREE from 'three';
import { PLANETS, SUN_DATA } from '../data/planets';
import {
  getPlanetTexture,
  getEarthCloudsTexture,
  getRingTexture,
  getGlowTexture,
} from './proceduralTextures';
import ErrorBoundary from '../components/ErrorBoundary';

function SunObject({ onSelect, isSelected }) {
  const meshRef = useRef();
  const sunTex = useMemo(() => getPlanetTexture('sun'), []);
  const glowTex = useMemo(() => getGlowTexture(), []);

  useFrame((_, delta) => {
    if (meshRef.current) meshRef.current.rotation.y += Math.min(delta, 0.05) * 0.08;
  });

  return (
    <group>
      <pointLight intensity={180} distance={140} decay={1.25} color="#FFF4D6" />
      <mesh
        ref={meshRef}
        onClick={(e) => {
          e.stopPropagation();
          onSelect(SUN_DATA);
        }}
        onPointerOver={() => {
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={() => {
          document.body.style.cursor = 'auto';
        }}
      >
        <sphereGeometry args={[3.8, 48, 48]} />
        <meshBasicMaterial map={sunTex} />
      </mesh>
      {/* Corona glow sprite */}
      <sprite scale={[16, 16, 1]}>
        <spriteMaterial
          map={glowTex}
          transparent
          opacity={0.75}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </sprite>
      {isSelected && (
        <mesh rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[4.2, 4.4, 64]} />
          <meshBasicMaterial color="#00D4FF" side={THREE.DoubleSide} transparent opacity={0.85} />
        </mesh>
      )}
    </group>
  );
}

function OrbitRing({ radius, active }) {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]}>
      <ringGeometry args={[radius - 0.04, radius + 0.04, 128]} />
      <meshBasicMaterial
        color={active ? '#00D4FF' : '#38BDF8'}
        transparent
        opacity={active ? 0.55 : 0.14}
        side={THREE.DoubleSide}
        depthWrite={false}
      />
    </mesh>
  );
}

function PlanetNode({
  planet,
  index,
  paused,
  isSelected,
  showLabels,
  onSelect,
  onPositionUpdate,
}) {
  const orbitRef = useRef();
  const bodyRef = useRef();
  const cloudsRef = useRef();
  const angleRef = useRef(index * 1.15 + 0.4);

  const tex = useMemo(() => getPlanetTexture(planet.id), [planet.id]);
  const cloudsTex = useMemo(() => (planet.id === 'earth' ? getEarthCloudsTexture() : null), [planet.id]);
  const ringTex = useMemo(
    () => (planet.hasRings ? getRingTexture(Boolean(planet.ringFaint)) : null),
    [planet.hasRings, planet.ringFaint]
  );

  // Build UV-mapped ring geometry so radial texture aligns properly
  const ringGeometry = useMemo(() => {
    if (!planet.hasRings) return null;
    const inner = planet.ringInner;
    const outer = planet.ringOuter;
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
  }, [planet.hasRings, planet.ringInner, planet.ringOuter]);

  useEffect(() => {
    return () => {
      if (ringGeometry) ringGeometry.dispose();
    };
  }, [ringGeometry]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    if (!paused) {
      angleRef.current += dt * planet.orbitSpeed * 0.22;
    }
    const x = Math.cos(angleRef.current) * planet.orbitRadius;
    const z = Math.sin(angleRef.current) * planet.orbitRadius;
    if (orbitRef.current) {
      orbitRef.current.position.set(x, 0, z);
    }
    if (bodyRef.current && !paused) {
      bodyRef.current.rotation.y += dt * planet.rotationSpeed * 0.65;
    }
    if (cloudsRef.current && !paused) {
      cloudsRef.current.rotation.y += dt * 0.45;
    }
    if (isSelected && orbitRef.current) {
      onPositionUpdate(orbitRef.current.position);
    }
  });

  const tiltRad = THREE.MathUtils.degToRad(planet.tilt || 0);

  return (
    <group>
      <OrbitRing radius={planet.orbitRadius} active={isSelected} />
      <group ref={orbitRef}>
        <group rotation={[0, 0, tiltRad]}>
          <mesh
            ref={bodyRef}
            onClick={(e) => {
              e.stopPropagation();
              onSelect(planet);
            }}
            onPointerOver={() => {
              document.body.style.cursor = 'pointer';
            }}
            onPointerOut={() => {
              document.body.style.cursor = 'auto';
            }}
          >
            <sphereGeometry args={[planet.radius3D, 40, 40]} />
            <meshStandardMaterial
              map={tex}
              roughness={planet.id === 'earth' ? 0.65 : 0.8}
              metalness={0.05}
            />
          </mesh>

          {cloudsTex && (
            <mesh ref={cloudsRef}>
              <sphereGeometry args={[planet.radius3D * 1.022, 32, 32]} />
              <meshStandardMaterial
                map={cloudsTex}
                transparent
                opacity={0.72}
                depthWrite={false}
              />
            </mesh>
          )}

          {planet.id === 'earth' && (
            <mesh>
              <sphereGeometry args={[planet.radius3D * 1.07, 28, 28]} />
              <meshBasicMaterial
                color="#38BDF8"
                transparent
                opacity={0.18}
                side={THREE.BackSide}
                blending={THREE.AdditiveBlending}
                depthWrite={false}
              />
            </mesh>
          )}

          {planet.hasRings && ringGeometry && ringTex && (
            <mesh geometry={ringGeometry} rotation={[-Math.PI / 2, 0, 0]}>
              <meshStandardMaterial
                map={ringTex}
                transparent
                opacity={planet.ringFaint ? 0.5 : 0.92}
                side={THREE.DoubleSide}
                depthWrite={false}
                roughness={0.7}
              />
            </mesh>
          )}
        </group>

        {isSelected && (
          <mesh rotation={[-Math.PI / 2, 0, 0]}>
            <ringGeometry args={[planet.radius3D + 0.35, planet.radius3D + 0.5, 48]} />
            <meshBasicMaterial color="#00D4FF" side={THREE.DoubleSide} transparent opacity={0.9} />
          </mesh>
        )}

        {showLabels && (
          <Html
            position={[0, planet.radius3D + 0.95, 0]}
            center
            distanceFactor={42}
            style={{ pointerEvents: 'none' }}
          >
            <div className="whitespace-nowrap rounded-full border border-white/15 bg-[#03040B]/75 px-2 py-0.5 text-[10px] font-medium tracking-wider text-[#F8FAFC] backdrop-blur-sm">
              {planet.name}
            </div>
          </Html>
        )}
      </group>
    </group>
  );
}

const DEFAULT_CAM_POS = new THREE.Vector3(0, 34, 62);
const DEFAULT_TARGET = new THREE.Vector3(0, 0, 0);

const CameraRig = forwardRef(function CameraRig({ selectedBody, followTargetRef }, ref) {
  const controlsRef = useRef();
  const { camera } = useThree();
  const desiredPosRef = useRef(null);
  const desiredTargetRef = useRef(null);

  useImperativeHandle(ref, () => ({
    zoomIn: () => {
      if (!controlsRef.current) return;
      const dir = new THREE.Vector3().subVectors(camera.position, controlsRef.current.target);
      if (dir.length() > 8) {
        dir.multiplyScalar(0.75);
        desiredPosRef.current = new THREE.Vector3().addVectors(controlsRef.current.target, dir);
        desiredTargetRef.current = controlsRef.current.target.clone();
      }
    },
    zoomOut: () => {
      if (!controlsRef.current) return;
      const dir = new THREE.Vector3().subVectors(camera.position, controlsRef.current.target);
      if (dir.length() < 120) {
        dir.multiplyScalar(1.3);
        desiredPosRef.current = new THREE.Vector3().addVectors(controlsRef.current.target, dir);
        desiredTargetRef.current = controlsRef.current.target.clone();
      }
    },
    resetCamera: () => {
      desiredPosRef.current = DEFAULT_CAM_POS.clone();
      desiredTargetRef.current = DEFAULT_TARGET.clone();
    },
  }));

  useEffect(() => {
    if (!selectedBody) return;
    if (selectedBody.id === 'sun') {
      desiredPosRef.current = new THREE.Vector3(0, 8, 18);
      desiredTargetRef.current = new THREE.Vector3(0, 0, 0);
    } else if (followTargetRef.current) {
      const p = followTargetRef.current;
      const dist = Math.max(4.5, selectedBody.radius3D * 4.4);
      desiredTargetRef.current = p.clone();
      desiredPosRef.current = new THREE.Vector3(p.x + dist, p.y + dist * 0.55, p.z + dist);
    }
  }, [selectedBody, followTargetRef]);

  useFrame((_, delta) => {
    const dt = Math.min(delta, 0.05);
    const controls = controlsRef.current;
    if (!controls) return;

    if (desiredPosRef.current && desiredTargetRef.current) {
      camera.position.lerp(desiredPosRef.current, dt * 3.8);
      controls.target.lerp(desiredTargetRef.current, dt * 4.2);
      if (camera.position.distanceTo(desiredPosRef.current) < 0.25) {
        desiredPosRef.current = null;
        desiredTargetRef.current = null;
      }
      controls.update();
    } else if (selectedBody && selectedBody.id !== 'sun' && followTargetRef.current) {
      controls.target.lerp(followTargetRef.current, dt * 2.5);
      controls.update();
    }
  });

  return (
    <OrbitControls
      ref={controlsRef}
      enableDamping
      dampingFactor={0.06}
      minDistance={5}
      maxDistance={130}
      onStart={() => {
        // Let the user immediately take control of the camera on drag/wheel
        desiredPosRef.current = null;
        desiredTargetRef.current = null;
      }}
    />
  );
});

const SolarSystemScene = forwardRef(function SolarSystemScene(
  { paused, selectedBody, showLabels, onSelectBody },
  ref
) {
  const followTargetRef = useRef(new THREE.Vector3());

  return (
    <ErrorBoundary>
      <Canvas
        camera={{ position: [0, 34, 62], fov: 46, near: 0.1, far: 600 }}
        dpr={[1, 1.8]}
        gl={{ antialias: true, powerPreference: 'high-performance' }}
        onPointerMissed={() => onSelectBody(null)}
        className="h-full w-full"
      >
        <color attach="background" args={['#03040B']} />
        <ambientLight intensity={0.28} color="#B8D4FA" />
        <hemisphereLight args={['#38BDF8', '#080D1B', 0.22]} />
        <Stars radius={180} depth={80} count={4500} factor={4.5} saturation={0.25} fade speed={0.3} />

        <SunObject
          isSelected={selectedBody?.id === 'sun'}
          onSelect={(body) => {
            followTargetRef.current.set(0, 0, 0);
            onSelectBody(body);
          }}
        />

        {PLANETS.map((planet, idx) => (
          <PlanetNode
            key={planet.id}
            planet={planet}
            index={idx}
            paused={paused}
            showLabels={showLabels}
            isSelected={selectedBody?.id === planet.id}
            onSelect={(p) => onSelectBody(p)}
            onPositionUpdate={(vec) => followTargetRef.current.copy(vec)}
          />
        ))}

        <CameraRig
          ref={ref}
          selectedBody={selectedBody}
          followTargetRef={followTargetRef}
        />
      </Canvas>
    </ErrorBoundary>
  );
});

export default SolarSystemScene;
