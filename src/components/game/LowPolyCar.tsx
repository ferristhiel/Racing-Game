import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface LowPolyCarProps {
  color?: string;
  rotating?: boolean;
  position?: [number, number, number];
}

const LowPolyCar = ({ color = '#00F2FF', rotating = true, position = [0, 0, 0] }: LowPolyCarProps) => {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (groupRef.current && rotating) {
      groupRef.current.rotation.y += delta * 0.3;
    }
  });

  const bodyGeometry = useMemo(() => {
    const shape = new THREE.Shape();
    // Car body profile
    shape.moveTo(-1.2, 0);
    shape.lineTo(1.2, 0);
    shape.lineTo(1.1, 0.3);
    shape.lineTo(0.8, 0.3);
    shape.lineTo(0.5, 0.7);
    shape.lineTo(-0.3, 0.7);
    shape.lineTo(-0.7, 0.4);
    shape.lineTo(-1.1, 0.3);
    shape.lineTo(-1.2, 0);

    const extrudeSettings = { steps: 1, depth: 0.8, bevelEnabled: false };
    const geo = new THREE.ExtrudeGeometry(shape, extrudeSettings);
    geo.center();
    return geo;
  }, []);

  const wheelGeo = useMemo(() => new THREE.CylinderGeometry(0.18, 0.18, 0.12, 6), []);

  return (
    <group ref={groupRef} position={position}>
      {/* Main body */}
      <mesh geometry={bodyGeometry} castShadow>
        <meshStandardMaterial color={color} flatShading roughness={0.8} metalness={0.1} />
      </mesh>

      {/* Hood / front accent */}
      <mesh position={[0.7, 0.12, 0]} castShadow>
        <boxGeometry args={[0.5, 0.08, 0.7]} />
        <meshStandardMaterial color="#1a1a2e" flatShading roughness={0.6} />
      </mesh>

      {/* Windshield */}
      <mesh position={[0.15, 0.45, 0]} rotation={[0, 0, 0.3]} castShadow>
        <boxGeometry args={[0.5, 0.02, 0.65]} />
        <meshStandardMaterial color="#334155" flatShading roughness={0.3} metalness={0.8} opacity={0.7} transparent />
      </mesh>

      {/* Spoiler */}
      <mesh position={[-1, 0.4, 0]} castShadow>
        <boxGeometry args={[0.15, 0.03, 0.85]} />
        <meshStandardMaterial color={color} flatShading roughness={0.8} />
      </mesh>
      {/* Spoiler supports */}
      <mesh position={[-0.95, 0.3, 0.25]}>
        <boxGeometry args={[0.04, 0.2, 0.04]} />
        <meshStandardMaterial color="#1a1a2e" flatShading />
      </mesh>
      <mesh position={[-0.95, 0.3, -0.25]}>
        <boxGeometry args={[0.04, 0.2, 0.04]} />
        <meshStandardMaterial color="#1a1a2e" flatShading />
      </mesh>

      {/* Headlights */}
      <mesh position={[1.15, 0.18, 0.25]}>
        <boxGeometry args={[0.05, 0.06, 0.12]} />
        <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={2} flatShading />
      </mesh>
      <mesh position={[1.15, 0.18, -0.25]}>
        <boxGeometry args={[0.05, 0.06, 0.12]} />
        <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={2} flatShading />
      </mesh>

      {/* Taillights */}
      <mesh position={[-1.15, 0.18, 0.3]}>
        <boxGeometry args={[0.05, 0.06, 0.1]} />
        <meshStandardMaterial color="#ff2222" emissive="#ff2222" emissiveIntensity={1.5} flatShading />
      </mesh>
      <mesh position={[-1.15, 0.18, -0.3]}>
        <boxGeometry args={[0.05, 0.06, 0.1]} />
        <meshStandardMaterial color="#ff2222" emissive="#ff2222" emissiveIntensity={1.5} flatShading />
      </mesh>

      {/* Wheels */}
      {[
        [0.7, -0.02, 0.48],
        [0.7, -0.02, -0.48],
        [-0.7, -0.02, 0.48],
        [-0.7, -0.02, -0.48],
      ].map((pos, i) => (
        <mesh key={i} geometry={wheelGeo} position={pos as [number, number, number]} rotation={[Math.PI / 2, 0, 0]} castShadow>
          <meshStandardMaterial color="#1a1a2e" flatShading roughness={0.9} />
        </mesh>
      ))}
    </group>
  );
};

export default LowPolyCar;
