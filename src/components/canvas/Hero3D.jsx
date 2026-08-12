import React, { useRef, useMemo, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Float, MeshWobbleMaterial } from '@react-three/drei';
import * as THREE from 'three';

// 3D Wireframe Icosahedron & Ring floating object
const FloatingGeometry = ({ isMobile }) => {
  const meshRef = useRef();
  const ringRef = useRef();
  const innerSphereRef = useRef();

  useFrame((state, delta) => {
    // Subtle continuous rotation
    if (meshRef.current) {
      meshRef.current.rotation.x += delta * 0.2;
      meshRef.current.rotation.y += delta * 0.25;
    }
    if (ringRef.current) {
      ringRef.current.rotation.x -= delta * 0.15;
      ringRef.current.rotation.z += delta * 0.1;
    }
    if (innerSphereRef.current) {
      innerSphereRef.current.rotation.y += delta * 0.3;
    }

    // Subtle mouse interaction & parallax tilt
    const { x, y } = state.pointer;
    state.camera.position.x = THREE.MathUtils.lerp(state.camera.position.x, x * 0.5, 0.05);
    state.camera.position.y = THREE.MathUtils.lerp(state.camera.position.y, y * 0.5, 0.05);
    state.camera.lookAt(0, 0, 0);
  });

  return (
    <Float
      speed={isMobile ? 1.5 : 2.5}
      rotationIntensity={isMobile ? 0.3 : 0.8}
      floatIntensity={isMobile ? 0.4 : 1.2}
    >
      <group>
        {/* Outer Wireframe Icosahedron */}
        <mesh ref={meshRef} scale={isMobile ? 1.4 : 1.9}>
          <icosahedronGeometry args={[1, isMobile ? 0 : 1]} />
          <meshBasicMaterial
            wireframe
            color="#4F8CFF"
            transparent
            opacity={0.6}
          />
        </mesh>

        {/* Inner Glowing Core Sphere */}
        <mesh ref={innerSphereRef} scale={isMobile ? 0.7 : 0.95}>
          <sphereGeometry args={[1, 32, 32]} />
          <MeshWobbleMaterial
            color="#8B5CF6"
            factor={isMobile ? 0.2 : 0.4}
            speed={1.5}
            roughness={0.2}
            metalness={0.8}
          />
        </mesh>

        {/* Orbiting Ring Element */}
        {!isMobile && (
          <mesh ref={ringRef} scale={2.6} rotation={[Math.PI / 3, 0, 0]}>
            <torusGeometry args={[1, 0.02, 16, 100]} />
            <meshBasicMaterial
              color="#22D3EE"
              transparent
              opacity={0.7}
            />
          </mesh>
        )}
      </group>
    </Float>
  );
};

// Interactive Background Particles
const ParticleField = ({ isMobile }) => {
  const pointsRef = useRef();
  const count = isMobile ? 500 : 2000;

  const [positions, colors] = useMemo(() => {
    const posArr = new Float32Array(count * 3);
    const colArr = new Float32Array(count * 3);

    const colorBlue = new THREE.Color('#4F8CFF');
    const colorPurple = new THREE.Color('#8B5CF6');
    const colorCyan = new THREE.Color('#22D3EE');

    for (let i = 0; i < count; i++) {
      // Random coordinates in 3D box
      posArr[i * 3] = (Math.random() - 0.5) * 18;
      posArr[i * 3 + 1] = (Math.random() - 0.5) * 18;
      posArr[i * 3 + 2] = (Math.random() - 0.5) * 18;

      // Random color picking between blue, purple, cyan
      const randColor = Math.random();
      let selectedColor = colorBlue;
      if (randColor > 0.66) selectedColor = colorCyan;
      else if (randColor > 0.33) selectedColor = colorPurple;

      colArr[i * 3] = selectedColor.r;
      colArr[i * 3 + 1] = selectedColor.g;
      colArr[i * 3 + 2] = selectedColor.b;
    }

    return [posArr, colArr];
  }, [count]);

  useFrame((state, delta) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.y += delta * (isMobile ? 0.02 : 0.05);
      pointsRef.current.rotation.x += delta * (isMobile ? 0.01 : 0.02);

      // Reactive mouse displacement effect
      const { x, y } = state.pointer;
      pointsRef.current.position.x = THREE.MathUtils.lerp(pointsRef.current.position.x, x * 0.4, 0.05);
      pointsRef.current.position.y = THREE.MathUtils.lerp(pointsRef.current.position.y, -y * 0.4, 0.05);
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={positions.length / 3}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={colors.length / 3}
          array={colors}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={isMobile ? 0.03 : 0.045}
        vertexColors
        transparent
        opacity={0.75}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
};

// Main Canvas Wrapper Component
const Hero3D = () => {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  return (
    <div style={{ width: '100%', height: '100%', position: 'absolute', inset: 0, pointerEvents: 'none' }}>
      <Canvas
        camera={{ position: [0, 0, 6], fov: 50 }}
        dpr={isMobile ? [1, 1.5] : [1, 2]}
        gl={{ antialias: !isMobile, alpha: true }}
      >
        <ambientLight intensity={0.6} />
        <directionalLight position={[10, 10, 5]} intensity={1.2} color="#4F8CFF" />
        <pointLight position={[-10, -10, -5]} intensity={0.8} color="#8B5CF6" />

        <ParticleField isMobile={isMobile} />
        <FloatingGeometry isMobile={isMobile} />
      </Canvas>
    </div>
  );
};

export default Hero3D;
