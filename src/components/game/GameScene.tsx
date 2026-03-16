import { Canvas } from '@react-three/fiber';
import { Environment, PerspectiveCamera } from '@react-three/drei';
import LowPolyCar from './LowPolyCar';

interface GameSceneProps {
  carColor?: string;
}

const Ground = () => (
  <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.2, 0]} receiveShadow>
    <planeGeometry args={[50, 50]} />
    <meshStandardMaterial color="#0d0d1a" flatShading roughness={1} />
  </mesh>
);

const GameScene = ({ carColor = '#00F2FF' }: GameSceneProps) => {
  return (
    <Canvas shadows className="!absolute inset-0">
      <PerspectiveCamera makeDefault position={[3, 2, 3]} fov={45} />

      {/* Lighting */}
      <ambientLight intensity={0.3} />
      <directionalLight
        position={[5, 8, 5]}
        intensity={1.5}
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-bias={-0.001}
      />
      <pointLight position={[-3, 2, -3]} intensity={0.5} color="#FF4D00" />
      <pointLight position={[3, 1, -2]} intensity={0.3} color="#00F2FF" />

      <Environment preset="city" />

      <LowPolyCar color={carColor} />
      <Ground />
    </Canvas>
  );
};

export default GameScene;
