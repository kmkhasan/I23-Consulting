import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Icosahedron, Torus, Octahedron, Sphere, MeshTransmissionMaterial } from '@react-three/drei';
import * as THREE from 'three';
import { Theme } from '../types';

// Augment JSX namespace to include React Three Fiber intrinsic elements
declare global {
  namespace JSX {
    interface IntrinsicElements {
      ambientLight: any;
      pointLight: any;
      group: any;
      mesh: any;
      boxGeometry: any;
      meshStandardMaterial: any;
      meshBasicMaterial: any;
      sphereGeometry: any;
    }
  }
}

interface SceneProps {
  theme: Theme;
}

// --- Scene 1: Business Advisory (The Crystal Strategy) ---
// Concept: Clarity, transparency, and upward growth.
// Visual: Ascending glass blocks in a spiral.
export const AdvisoryScene: React.FC<SceneProps> = ({ theme }) => {
  const groupRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.getElapsedTime() * 0.2;
    }
  });

  const blocks = Array.from({ length: 6 }).map((_, i) => ({
    position: [Math.sin(i * 1) * 1.2, i * 0.6 - 1.5, Math.cos(i * 1) * 1.2] as [number, number, number],
    rotation: [0, -i * 0.5, 0] as [number, number, number],
    scale: 1 + i * 0.1,
  }));

  const glassColor = theme === 'dark' ? '#818cf8' : '#a5b4fc';

  return (
    <Float speed={2} rotationIntensity={0.2} floatIntensity={0.5}>
      <group ref={groupRef} rotation={[0.2, 0, 0]}>
        {blocks.map((block, i) => (
          <mesh key={i} position={block.position} rotation={block.rotation}>
            <boxGeometry args={[1, 0.2, 1]} />
            {/* High-quality glass material */}
            <MeshTransmissionMaterial 
              backside
              samples={4}
              thickness={0.5}
              chromaticAberration={0.1}
              anisotropy={0.1}
              distortion={0.1}
              distortionScale={0.1}
              temporalDistortion={0.1}
              color={glassColor}
              metalness={0.1}
              roughness={0.1}
              transmission={1}
            />
          </mesh>
        ))}
        {/* Central Axis Light */}
        <pointLight position={[0, 0, 0]} intensity={2} color={glassColor} distance={5} />
      </group>
    </Float>
  );
};

// --- Scene 2: Legal Support (The Golden Balance) ---
// Concept: Stability, protection, and equilibrium.
// Visual: Abstract geometric scales balancing on a fulcrum, metallic finish.
export const LegalScene: React.FC<SceneProps> = ({ theme }) => {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      // Very slow, dignified rotation
      groupRef.current.rotation.y = Math.sin(state.clock.getElapsedTime() * 0.3) * 0.1;
    }
  });

  const metalColor = theme === 'dark' ? '#e2e8f0' : '#cbd5e1'; // Silver/Platinum
  const accentColor = theme === 'dark' ? '#fbbf24' : '#d97706'; // Gold accent

  return (
    <Float speed={1} rotationIntensity={0.1} floatIntensity={0.5}>
      <group ref={groupRef}>
        {/* Central Shield/Fulcrum */}
        <mesh position={[0, 0, 0]}>
          <Octahedron args={[1.2, 0]} />
          <meshStandardMaterial 
            color={metalColor} 
            roughness={0.2} 
            metalness={1} 
            envMapIntensity={1} 
          />
        </mesh>
        
        {/* Protection Ring */}
        <mesh rotation={[Math.PI / 2, 0, 0]}>
           <Torus args={[2.2, 0.05, 16, 100]} />
           <meshStandardMaterial color={accentColor} emissive={accentColor} emissiveIntensity={0.5} />
        </mesh>

        {/* Floating Elements (The Scales) */}
        <group position={[-2, 0.5, 0]}>
           <mesh>
              <Sphere args={[0.5, 32, 32]} />
              <meshStandardMaterial color={metalColor} roughness={0.1} metalness={0.8} />
           </mesh>
        </group>
        <group position={[2, -0.5, 0]}>
           <mesh>
              <Sphere args={[0.5, 32, 32]} />
              <meshStandardMaterial color={metalColor} roughness={0.1} metalness={0.8} />
           </mesh>
        </group>
      </group>
    </Float>
  );
};

// --- Scene 3: IT Solutions (The Neural Nexus) ---
// Concept: Connectivity, complexity, and future-tech.
// Visual: Glowing node network with orbiting satellites.
export const ITScene: React.FC<SceneProps> = ({ theme }) => {
  const groupRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.x = t * 0.1;
      groupRef.current.rotation.y = t * 0.15;
    }
    if (ringRef.current) {
      ringRef.current.rotation.z = -t * 0.2;
      ringRef.current.rotation.x = Math.sin(t * 0.5) * 0.2;
    }
  });

  const mainColor = theme === 'dark' ? '#6366f1' : '#312e81'; // Indigo
  const glowColor = theme === 'dark' ? '#818cf8' : '#4f46e5';

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={0.2}>
      <group>
        {/* Central Core */}
        <group ref={groupRef}>
          <Icosahedron args={[1.2, 1]}>
            <meshStandardMaterial 
              color={mainColor} 
              wireframe 
              transparent 
              opacity={0.15} 
            />
          </Icosahedron>
          {/* Inner Glowing Core */}
          <mesh>
            <Icosahedron args={[0.8, 0]} />
            <meshStandardMaterial 
              color={mainColor} 
              roughness={0.2}
              metalness={0.8}
            />
          </mesh>
        </group>

        {/* Orbiting Data Ring */}
        <group ref={ringRef}>
           <Torus args={[2.5, 0.02, 16, 100]} rotation={[Math.PI / 2, 0, 0]}>
              <meshStandardMaterial color={glowColor} emissive={glowColor} emissiveIntensity={2} />
           </Torus>
           {/* Satellites */}
           <mesh position={[2.5, 0, 0]}>
             <boxGeometry args={[0.2, 0.2, 0.2]} />
             <meshStandardMaterial color="white" />
           </mesh>
           <mesh position={[-2.5, 0, 0]}>
             <boxGeometry args={[0.2, 0.2, 0.2]} />
             <meshStandardMaterial color="white" />
           </mesh>
           <mesh position={[0, 2.5, 0]}>
             <boxGeometry args={[0.2, 0.2, 0.2]} />
             <meshStandardMaterial color="white" />
           </mesh>
        </group>
        
        {/* Floating Particles */}
        {Array.from({ length: 10 }).map((_, i) => (
           <mesh key={i} position={[
             (Math.random() - 0.5) * 5,
             (Math.random() - 0.5) * 5,
             (Math.random() - 0.5) * 5
           ]}>
             <sphereGeometry args={[0.05]} />
             <meshBasicMaterial color={glowColor} />
           </mesh>
        ))}
      </group>
    </Float>
  );
};