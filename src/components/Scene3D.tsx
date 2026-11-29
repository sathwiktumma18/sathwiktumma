import React, { useEffect, useRef, useState, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sparkles, MeshDistortMaterial, Torus } from '@react-three/drei';
import * as THREE from 'three';

function ArchitecturalSculpture({ isMobile }: { isMobile: boolean }) {
  const groupRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const wireRef = useRef<THREE.Mesh>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const scrollProgressRef = useRef(0);

  useEffect(() => {
    const updateScroll = () => {
      const maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      );
      scrollProgressRef.current = Math.min(Math.max(window.scrollY / maxScroll, 0), 1);
    };
    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    return () => window.removeEventListener('scroll', updateScroll);
  }, []);

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    const s = scrollProgressRef.current;

    if (groupRef.current) {
      // Shift spatial composition gently as visitor scrolls through chapters
      const baseX = isMobile ? 0 : THREE.MathUtils.lerp(1.45, -1.35, Math.sin(s * Math.PI));
      const baseY = isMobile ? 0.35 : THREE.MathUtils.lerp(0.08, -0.15, s);
      groupRef.current.position.x = THREE.MathUtils.lerp(groupRef.current.position.x, baseX, 0.04);
      groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, baseY, 0.04);

      const pointerX = isMobile ? 0 : state.pointer.y * 0.28;
      const pointerY = isMobile ? 0 : state.pointer.x * 0.36;

      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        pointerX + s * 1.4,
        0.04
      );
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        pointerY + t * 0.14 + s * Math.PI * 1.35,
        0.04
      );
    }

    if (coreRef.current) {
      coreRef.current.rotation.z = t * 0.1;
    }
    if (wireRef.current) {
      wireRef.current.rotation.y = -t * 0.12;
    }
    if (ring1Ref.current) {
      ring1Ref.current.rotation.z = t * 0.22 + s * 2.2;
      ring1Ref.current.rotation.x = 0.95 + Math.sin(t * 0.3) * 0.22;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.z = -t * 0.16 - s * 1.8;
      ring2Ref.current.rotation.y = Math.cos(t * 0.25) * 0.38;
    }
  });

  const scale = isMobile ? 0.72 : 1.02;

  return (
    <group ref={groupRef} position={[isMobile ? 0 : 1.45, 0, -0.4]} scale={scale}>
      <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.6}>
        {/* Primary Twisted Architectural TorusKnot */}
        <mesh ref={coreRef} scale={0.9}>
          <torusKnotGeometry args={[1, 0.26, isMobile ? 96 : 160, 24, 2, 3]} />
          <MeshDistortMaterial
            color="#1D1815"
            metalness={0.92}
            roughness={0.18}
            distort={0.14}
            speed={1.3}
          />
        </mesh>

        {/* Outer Copper Wireframe Polyhedron */}
        <mesh ref={wireRef} scale={1.75}>
          <icosahedronGeometry args={[1, 1]} />
          <meshStandardMaterial
            color="#E86F2C"
            wireframe
            transparent
            opacity={0.18}
            emissive="#E86F2C"
            emissiveIntensity={0.28}
          />
        </mesh>

        {/* Orbital Copper Ring */}
        <Torus ref={ring1Ref} args={[2.22, 0.012, 14, 100]}>
          <meshStandardMaterial
            color="#E86F2C"
            emissive="#E86F2C"
            emissiveIntensity={0.95}
            roughness={0.15}
          />
        </Torus>

        {/* Orbital Glacier Silver Ring */}
        <Torus ref={ring2Ref} args={[2.62, 0.008, 12, 100]} rotation={[1.25, 0.35, 0]}>
          <meshStandardMaterial
            color="#7FA3B8"
            emissive="#7FA3B8"
            emissiveIntensity={0.7}
            transparent
            opacity={0.5}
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
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkViewport = () => setIsMobile(window.innerWidth < 768);
    checkViewport();
    window.addEventListener('resize', checkViewport);
    return () => window.removeEventListener('resize', checkViewport);
  }, []);

  return (
    <WebGLErrorBoundary>
      <div className="pointer-events-none fixed inset-0 z-0 opacity-75">
        <Canvas
          camera={{ position: [0, 0, isMobile ? 7.6 : 6.6], fov: 44 }}
          dpr={isMobile ? [1, 1.25] : [1, 1.75]}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        >
          <Suspense fallback={null}>
            <ambientLight intensity={0.4} color="#F4EFE6" />
            <directionalLight position={[5, 6, 5]} intensity={2.1} color="#FFF4E6" />
            <pointLight position={[-4, -3, 3]} intensity={2.8} color="#E86F2C" />
            <pointLight position={[4, 2, -2]} intensity={1.9} color="#7FA3B8" />

            <ArchitecturalSculpture isMobile={isMobile} />

            <Sparkles
              count={isMobile ? 28 : 65}
              scale={[14, 9, 6]}
              size={1.4}
              speed={0.28}
              opacity={0.38}
              color="#E86F2C"
            />
            <Sparkles
              count={isMobile ? 16 : 38}
              scale={[14, 9, 6]}
              size={1.1}
              speed={0.22}
              opacity={0.26}
              color="#7FA3B8"
            />
          </Suspense>
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
};
