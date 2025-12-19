import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';
import * as THREE from 'three';

// Particle Wave Component
const ParticleWave = () => {
  const ref = useRef<THREE.Points>(null);
  
  const { positions, colors } = useMemo(() => {
    const count = 5000;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    
    for (let i = 0; i < count; i++) {
      // x: spread wide
      positions[i * 3] = (Math.random() - 0.5) * 25; 
      // y: flat plane initially
      positions[i * 3 + 1] = (Math.random() - 0.5) * 2; 
      // z: depth
      positions[i * 3 + 2] = (Math.random() - 0.5) * 15;

      // Colors: Cyan to White gradient
      const color = new THREE.Color();
      if (Math.random() > 0.8) {
        color.setHex(0xffffff); // White sparkle
      } else {
        color.setHex(0x05f2c7); // Brand Cyan
      }
      colors[i * 3] = color.r;
      colors[i * 3 + 1] = color.g;
      colors[i * 3 + 2] = color.b;
    }
    
    return { positions, colors };
  }, []);

  useFrame((state) => {
    if (!ref.current) return;
    
    const time = state.clock.getElapsedTime();
    const positions = ref.current.geometry.attributes.position.array as Float32Array;
    
    for (let i = 0; i < 5000; i++) {
      const x = positions[i * 3];
      const z = positions[i * 3 + 2];
      
      // Wave equation
      // y = sin(x + t) + cos(z + t)
      positions[i * 3 + 1] = 
        Math.sin(x * 0.3 + time * 0.5) * 1.5 + 
        Math.cos(z * 0.2 + time * 0.3) * 1.0 +
        Math.sin(x * 0.5 + z * 0.5 + time) * 0.5;
    }
    
    ref.current.geometry.attributes.position.needsUpdate = true;
    
    // Slow rotation
    ref.current.rotation.y = time * 0.05;
  });

  return (
    <Points ref={ref} positions={positions} colors={colors} stride={3} frustumCulled={false}>
      <PointMaterial
        transparent
        vertexColors
        size={0.08}
        sizeAttenuation={true}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </Points>
  );
};

const ParticleBackground: React.FC<{ style?: React.CSSProperties }> = ({ style }) => {
  return (
    <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 0, ...style }}>
      <Canvas camera={{ position: [0, 5, 10], fov: 60 }}>
        <fog attach="fog" args={['#0b1120', 5, 20]} />
        <ambientLight intensity={0.5} />
        <ParticleWave />
      </Canvas>
    </div>
  );
};

export default ParticleBackground;
