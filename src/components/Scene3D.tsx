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
  const satelliteRef = useRef<THREE.Mesh>(null);

  const scrollProgressRef = useRef(0);
  // Global normalized cursor coordinates [-1, 1] tracked across entire window
  const pointerRef = useRef({ x: 0, y: 0 });
  const smoothPointerRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const updateScroll = () => {
      const maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      );
      scrollProgressRef.current = Math.min(Math.max(window.scrollY / maxScroll, 0), 1);
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = -((e.clientY / window.innerHeight) * 2 - 1);
      pointerRef.current.x = nx;
      pointerRef.current.y = ny;
    };

    const handlePointerLeave = () => {
      pointerRef.current.x = 0;
      pointerRef.current.y = 0;
    };

    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('mouseleave', handlePointerLeave);
    return () => {
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('mouseleave', handlePointerLeave);
    };
  }, []);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    const s = scrollProgressRef.current;
    const lerpFactor = Math.min(delta * 4.5, 0.12);

    // Smooth damped cursor tracking everywhere on the page
    smoothPointerRef.current.x = THREE.MathUtils.lerp(
      smoothPointerRef.current.x,
      pointerRef.current.x,
      lerpFactor
    );
    smoothPointerRef.current.y = THREE.MathUtils.lerp(
      smoothPointerRef.current.y,
      pointerRef.current.y,
      lerpFactor
    );

    const px = smoothPointerRef.current.x;
    const py = smoothPointerRef.current.y;

    if (groupRef.current) {
      const scrollX = isMobile ? 0 : THREE.MathUtils.lerp(1.4, -1.25, Math.sin(s * Math.PI));
      const scrollY = isMobile ? 0.35 : THREE.MathUtils.lerp(0.08, -0.18, s);

      // Respond noticeably yet smoothly in position AND rotation to cursor motion
      const targetX = scrollX + (isMobile ? 0 : px * 0.65);
      const targetY = scrollY + (isMobile ? 0 : py * 0.45);

      groupRef.current.position.x = THREE.MathUtils.lerp(groupRef.current.position.x, targetX, lerpFactor);
      groupRef.current.position.y = THREE.MathUtils.lerp(groupRef.current.position.y, targetY, lerpFactor);

      const targetRotX = -py * 0.55 + s * 1.45 + Math.sin(t * 0.35) * 0.08;
      const targetRotY = px * 0.75 + t * 0.16 + s * Math.PI * 1.35;

      groupRef.current.rotation.x = THREE.MathUtils.lerp(groupRef.current.rotation.x, targetRotX, lerpFactor);
      groupRef.current.rotation.y = THREE.MathUtils.lerp(groupRef.current.rotation.y, targetRotY, lerpFactor);
    }

    if (coreRef.current) {
      coreRef.current.rotation.z = t * 0.11 + px * 0.25;
    }
    if (wireRef.current) {
      wireRef.current.rotation.y = -t * 0.14 - px * 0.35;
      wireRef.current.rotation.x = py * 0.3;
    }
    if (ring1Ref.current) {
      ring1Ref.current.rotation.z = t * 0.24 + s * 2.1 + px * 0.4;
      ring1Ref.current.rotation.x = 0.95 + py * 0.35 + Math.sin(t * 0.3) * 0.2;
    }
    if (ring2Ref.current) {
      ring2Ref.current.rotation.z = -t * 0.18 - s * 1.8 - px * 0.35;
      ring2Ref.current.rotation.y = Math.cos(t * 0.25) * 0.35 + py * 0.3;
    }
    if (satelliteRef.current) {
      // Smooth glowing orb tracking user cursor in foreground parallax
      const satX = isMobile ? Math.cos(t * 0.6) * 1.5 : px * 3.1;
      const satY = isMobile ? Math.sin(t * 0.6) * 0.9 : py * 1.9;
      satelliteRef.current.position.x = THREE.MathUtils.lerp(satelliteRef.current.position.x, satX, lerpFactor * 1.15);
      satelliteRef.current.position.y = THREE.MathUtils.lerp(satelliteRef.current.position.y, satY, lerpFactor * 1.15);
      satelliteRef.current.rotation.y = t * 0.8;
    }
  });

  const scale = isMobile ? 0.7 : 1.02;

  return (
    <>
      <group ref={groupRef} position={[isMobile ? 0 : 1.4, 0, -0.4]} scale={scale}>
        <Float speed={1.5} rotationIntensity={0.28} floatIntensity={0.55}>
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
              opacity={0.2}
              emissive="#E86F2C"
              emissiveIntensity={0.32}
            />
          </mesh>

          {/* Orbital Copper Ring */}
          <Torus ref={ring1Ref} args={[2.22, 0.013, 14, 100]}>
            <meshStandardMaterial
              color="#E86F2C"
              emissive="#E86F2C"
              emissiveIntensity={1.0}
              roughness={0.15}
            />
          </Torus>

          {/* Orbital Glacier Silver Ring */}
          <Torus ref={ring2Ref} args={[2.62, 0.009, 12, 100]} rotation={[1.25, 0.35, 0]}>
            <meshStandardMaterial
              color="#7FA3B8"
              emissive="#7FA3B8"
              emissiveIntensity={0.75}
              transparent
              opacity={0.55}
            />
          </Torus>
        </Float>
      </group>

      {/* Smooth Cursor-Following 3D Glass Octahedron */}
      <mesh ref={satelliteRef} position={[0, 0, 1.4]} scale={isMobile ? 0.14 : 0.18}>
        <octahedronGeometry args={[1, 0]} />
        <meshStandardMaterial
          color="#E86F2C"
          emissive="#E86F2C"
          emissiveIntensity={0.9}
          wireframe
          transparent
          opacity={0.65}
        />
      </mesh>
    </>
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
      <div className="pointer-events-none fixed inset-0 z-0 opacity-80">
        <Canvas
          camera={{ position: [0, 0, isMobile ? 7.6 : 6.6], fov: 44 }}
          dpr={isMobile ? [1, 1.25] : [1, 1.75]}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        >
          <Suspense fallback={null}>
            <ambientLight intensity={0.42} color="#F4EFE6" />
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
