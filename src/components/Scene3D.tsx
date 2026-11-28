import React, { useRef, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sparkles, MeshDistortMaterial, Torus } from '@react-three/drei';
import * as THREE from 'three';

function KineticSculpture() {
  const groupRef = useRef<THREE.Group>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      // Smoothly follow pointer
      const targetX = state.pointer.y * 0.35;
      const targetY = state.pointer.x * 0.45 + t * 0.14;
      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetX, 0.05);
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetY, 0.05);
    }
    if (ring1Ref.current) {
      ring1Ref.current.rotation.z = t * 0.25;
      ring1Ref.current.rotation.x = Math.sin(t * 0.3) * 0.4 + 0.9;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.z = -t * 0.2;
      ring2Ref.current.rotation.y = Math.cos(t * 0.25) * 0.5;
    }
  });

  return (
    <group ref={groupRef} position={[1.35, 0, 0]}>
      <Float speed={2} rotationIntensity={0.4} floatIntensity={0.8}>
        {/* Core Obsidian Liquid Metal Sculpture */}
        <mesh scale={1.35}>
          <icosahedronGeometry args={[1, 4]} />
          <MeshDistortMaterial
            color="#111118"
            metalness={0.92}
            roughness={0.14}
            distort={0.28}
            speed={1.8}
          />
        </mesh>

        {/* Outer Wireframe Lattice */}
        <mesh scale={1.58}>
          <icosahedronGeometry args={[1, 1]} />
          <meshStandardMaterial
            color="#C8FF00"
            wireframe
            transparent
            opacity={0.22}
            emissive="#C8FF00"
            emissiveIntensity={0.35}
          />
        </mesh>

        {/* Orbital Glass / Volt Rings */}
        <Torus ref={ring1Ref} args={[2.15, 0.015, 16, 120]}>
          <meshStandardMaterial
            color="#C8FF00"
            emissive="#C8FF00"
            emissiveIntensity={1.2}
            roughness={0.1}
          />
        </Torus>

        <Torus ref={ring2Ref} args={[2.55, 0.01, 16, 120]} rotation={[1.2, 0.4, 0]}>
          <meshStandardMaterial
            color="#38BDF8"
            emissive="#38BDF8"
            emissiveIntensity={0.9}
            transparent
            opacity={0.55}
          />
        </Torus>
      </Float>
    </group>
  );
}

class WebGLErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

export const Scene3D: React.FC = () => {
  return (
    <WebGLErrorBoundary>
      <div className="pointer-events-none fixed inset-0 z-0 opacity-85">
        <Canvas
          camera={{ position: [0, 0, 6.5], fov: 45 }}
          dpr={[1, 1.75]}
          gl={{ antialias: true, alpha: true }}
        >
          <Suspense fallback={null}>
            <ambientLight intensity={0.45} />
            <directionalLight position={[5, 6, 5]} intensity={2.2} color="#ffffff" />
            <pointLight position={[-4, -3, 3]} intensity={2.5} color="#C8FF00" />
            <pointLight position={[4, 2, -2]} intensity={1.8} color="#38BDF8" />

            <KineticSculpture />

            <Sparkles
              count={90}
              scale={[14, 9, 6]}
              size={1.6}
              speed={0.35}
              opacity={0.45}
              color="#C8FF00"
            />
            <Sparkles
              count={55}
              scale={[14, 9, 6]}
              size={1.2}
              speed={0.25}
              opacity={0.3}
              color="#38BDF8"
            />
          </Suspense>
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
};
