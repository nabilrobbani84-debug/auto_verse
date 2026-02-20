import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Environment, ContactShadows, Float, MeshDistortMaterial } from '@react-three/drei';

function FloatingShape() {
  const meshRef = useRef();

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    meshRef.current.rotation.x = t * 0.2;
    meshRef.current.rotation.y = t * 0.3;
  });

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
      <mesh ref={meshRef}>
        <icosahedronGeometry args={[1, 0]} />
        <MeshDistortMaterial 
          color="#00ff88" 
          envMapIntensity={1} 
          clearcoat={1} 
          roughness={0} 
          metalness={1} 
          distort={0.4} 
          speed={2} 
        />
      </mesh>
    </Float>
  );
}

function Ring() {
    const ref = useRef();
    useFrame((state) => {
        ref.current.rotation.z = state.clock.getElapsedTime() * 0.1;
    });
    return (
        <mesh ref={ref} rotation={[Math.PI / 2, 0, 0]} position={[0, -1.5, 0]}>
            <torusGeometry args={[3, 0.02, 16, 100]} />
            <meshStandardMaterial color="#00bfff" emissive="#00bfff" emissiveIntensity={2} toneMapped={false} />
        </mesh>
    )
}

const Showroom3D = () => {
  return (
    <div className="h-full w-full absolute top-0 left-0 z-0">
      <Canvas>
        <PerspectiveCamera makeDefault position={[0, 0, 6]} fov={50} />
        <ambientLight intensity={0.5} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={10} color="#00ff88" />
        <spotLight position={[-10, -10, -10]} angle={0.15} penumbra={1} intensity={10} color="#00bfff" />
        
        <FloatingShape />
        <Ring />
        
        <Environment preset="city" />
        <ContactShadows position={[0, -2, 0]} opacity={0.5} scale={10} blur={2.5} far={4} color="#000000" />
        <OrbitControls enableZoom={false} enablePan={false} autoRotate autoRotateSpeed={0.5} />
      </Canvas>
    </div>
  );
};

export default Showroom3D;
