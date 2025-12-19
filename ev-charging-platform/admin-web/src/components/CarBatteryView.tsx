import React, { useMemo, useRef, useState, useEffect } from 'react';
import { Card, Row, Col, Progress, Tag, Typography, Button, Radio } from 'antd';
import { CheckCircleOutlined, WarningOutlined, ThunderboltOutlined, LockOutlined, UnlockOutlined, CarOutlined, PauseCircleOutlined, AlertOutlined, CloseOutlined, SafetyCertificateOutlined, BlockOutlined } from '@ant-design/icons';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Stars, Float } from '@react-three/drei';
import { EffectComposer, Bloom } from '@react-three/postprocessing';
import * as THREE from 'three';
import type { BatteryHealth, CarInfo } from '../services/recordService';

const { Title, Text } = Typography;

interface CarBatteryViewProps {
  car: CarInfo;
  battery: BatteryHealth;
}

type ViewState = 'charging' | 'driving' | 'stopped' | 'low_power';

interface BatteryCellDetail {
  id: number;
  status: 'Normal' | 'Warning' | 'Critical';
  voltage: number;
  temperature: number;
  manufacturer: string;
  productionDate: string;
  traceCode: string;
  blockchainProvider: string;
}

// Mock Data Generator
const getCellDetail = (id: number): BatteryCellDetail => {
  const manufacturers = ['CATL', 'BYD', 'LG Energy', 'Panasonic'];
  const providers = ['Hyperledger Fabric', 'Ethereum Enterprise', 'AntChain'];
  const random = (seed: number) => {
    const x = Math.sin(seed++) * 10000;
    return x - Math.floor(x);
  };
  
  const r = random(id);
  const status = r > 0.95 ? 'Critical' : r > 0.85 ? 'Warning' : 'Normal';
  
  return {
    id,
    status,
    voltage: 3.2 + random(id + 1) * 0.5,
    temperature: 25 + random(id + 2) * 20,
    manufacturer: manufacturers[Math.floor(random(id + 3) * manufacturers.length)],
    productionDate: `2023-${Math.floor(random(id + 4) * 12) + 1}-${Math.floor(random(id + 5) * 28) + 1}`,
    traceCode: `BAT-${id.toString().padStart(4, '0')}-${Math.random().toString(36).substring(7).toUpperCase()}`,
    blockchainProvider: providers[Math.floor(random(id + 6) * providers.length)]
  };
};

// 3D Car Chassis Component - Holographic Wireframe Style
const CarModel = ({ viewState }: { viewState: ViewState }) => {
  const wheelRef1 = useRef<THREE.Mesh>(null);
  const wheelRef2 = useRef<THREE.Mesh>(null);
  const wheelRef3 = useRef<THREE.Mesh>(null);
  const wheelRef4 = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (viewState === 'driving') {
      const speed = 10 * delta;
      if (wheelRef1.current) wheelRef1.current.rotation.x += speed;
      if (wheelRef2.current) wheelRef2.current.rotation.x += speed;
      if (wheelRef3.current) wheelRef3.current.rotation.x += speed;
      if (wheelRef4.current) wheelRef4.current.rotation.x += speed;
    }
  });

  return (
    <group>
      <Float speed={viewState === 'driving' ? 0 : 2} rotationIntensity={viewState === 'driving' ? 0 : 0.2} floatIntensity={viewState === 'driving' ? 0 : 0.5}>
        {/* Main Body - Holographic Wireframe */}
        <mesh position={[0, 0.5, 0]}>
          <boxGeometry args={[1.9, 0.6, 4.6]} />
          <meshBasicMaterial color={viewState === 'low_power' ? "#ff4d4f" : "#05f2c7"} wireframe transparent opacity={0.3} />
        </mesh>
        
        {/* Cabin - Holographic Wireframe */}
        <mesh position={[0, 1.3, -0.2]}>
           <boxGeometry args={[1.7, 1.0, 2.8]} />
           <meshBasicMaterial color={viewState === 'low_power' ? "#ff4d4f" : "#05f2c7"} wireframe transparent opacity={0.2} />
        </mesh>

        {/* Wheels - Holographic */}
        <mesh ref={wheelRef1} position={[0.9, 0.4, 1.5]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.4, 0.4, 0.4, 16]} />
          <meshBasicMaterial color={viewState === 'low_power' ? "#ff4d4f" : "#05f2c7"} wireframe transparent opacity={0.4} />
        </mesh>
        <mesh ref={wheelRef2} position={[-0.9, 0.4, 1.5]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.4, 0.4, 0.4, 16]} />
          <meshBasicMaterial color={viewState === 'low_power' ? "#ff4d4f" : "#05f2c7"} wireframe transparent opacity={0.4} />
        </mesh>
        <mesh ref={wheelRef3} position={[0.9, 0.4, -1.5]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.4, 0.4, 0.4, 16]} />
          <meshBasicMaterial color={viewState === 'low_power' ? "#ff4d4f" : "#05f2c7"} wireframe transparent opacity={0.4} />
        </mesh>
        <mesh ref={wheelRef4} position={[-0.9, 0.4, -1.5]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.4, 0.4, 0.4, 16]} />
          <meshBasicMaterial color={viewState === 'low_power' ? "#ff4d4f" : "#05f2c7"} wireframe transparent opacity={0.4} />
        </mesh>
      </Float>
    </group>
  );
};

// 3D Battery Pack Component - Realistic 4680 Cells
const BatteryPack = ({ viewState, onCellClick }: { viewState: ViewState, onCellClick: (id: number) => void }) => {
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const [hoveredId, setHoveredId] = useState<number | null>(null);
  
  // Define cell capacities for simulation
  const cellCapacities = useMemo(() => {
    return new Array(16 * 8).fill(0).map((_, i) => ({
      id: i,
      level: Math.random() * 0.4 + 0.6 // Random level between 60% and 100%
    }));
  }, []);

  const { count, tempObject } = useMemo(() => {
    const rows = 16;
    const cols = 8;
    const count = rows * cols;
    const tempObject = new THREE.Object3D();
    return { count, tempObject };
  }, []);

  useFrame((state) => {
    if (!meshRef.current) return;
    
    let i = 0;
    const time = state.clock.getElapsedTime();
    
    for (let x = 0; x < 8; x++) {
      for (let z = 0; z < 16; z++) {
        const id = i++;
        const cellData = cellCapacities[id];
        
        tempObject.position.set(
          (x - 3.5) * 0.18, 
          0.5, 
          (z - 7.5) * 0.22
        );
        
        // Scale up hovered cell
        const scale = hoveredId === id ? 1.2 : 1;
        tempObject.scale.set(scale, scale, scale);
        
        tempObject.updateMatrix();
        meshRef.current.setMatrixAt(id, tempObject.matrix);
        
        const color = new THREE.Color();
        
        if (hoveredId === id) {
           color.set('#ffffff'); // White highlight on hover
        } else {
           // Base color based on charge level
           
           if (viewState === 'low_power') {
              // Flashing red for warning
              const pulse = (Math.sin(time * 5) + 1) * 0.5;
              color.setHSL(0, 1, 0.2 + pulse * 0.3);
           } else {
              // Normal state: Metallic Cylinder Look
              // We simulate "fill level" by color intensity
              // Green (High) -> Yellow (Med) -> Red (Low)
              const level = cellData.level;
              if (level > 0.8) {
                 // Green: H=120deg (0.33)
                 color.setHSL(0.33, 1, 0.4); 
              } else if (level > 0.4) {
                 // Yellow: H=60deg (0.16)
                 color.setHSL(0.16, 1, 0.4);
              } else {
                 // Red: H=0deg (0)
                 color.setHSL(0, 1, 0.4);
              }
           }
        }
        
        meshRef.current.setColorAt(id, color);
      }
    }
    meshRef.current.instanceMatrix.needsUpdate = true;
    if (meshRef.current.instanceColor) meshRef.current.instanceColor.needsUpdate = true;
  });

  return (
    <group position={[0, -0.2, 0]}>
      {/* Battery Case Base */}
      <mesh position={[0, 0.4, 0]}>
        <boxGeometry args={[1.6, 0.15, 3.8]} />
        <meshStandardMaterial color="#1a1a1a" roughness={0.2} metalness={0.8} />
      </mesh>
      
      {/* Battery Cells - Cylinder 4680 Style */}
      <instancedMesh 
        ref={meshRef} 
        args={[undefined, undefined, count]}
        onPointerOver={(e) => { e.stopPropagation(); setHoveredId(e.instanceId); document.body.style.cursor = 'pointer'; }}
        onPointerOut={(e) => { setHoveredId(null); document.body.style.cursor = 'auto'; }}
        onClick={(e) => { 
          e.stopPropagation(); 
          if (e.instanceId !== undefined) onCellClick(e.instanceId); 
        }}
      >
        {/* 4680 Form Factor: Cylinder */}
        <cylinderGeometry args={[0.06, 0.06, 0.2, 32]} />
        <meshStandardMaterial 
           roughness={0.1} 
           metalness={0.9} 
           emissive="#000"
        />
      </instancedMesh>
    </group>
  );
};

// Charging Particle Stream
const ChargingStream = () => {
  const count = 100;
  const mesh = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const particles = useMemo(() => {
    return new Array(count).fill(0).map(() => ({
      t: Math.random() * 100,
      speed: 0.05 + Math.random() * 0.05,
      offset: Math.random() * Math.PI * 2
    }));
  }, []);

  useFrame(() => {
    if (!mesh.current) return;
    
    particles.forEach((particle, i) => {
      particle.t += particle.speed;
      const t = particle.t % 1;
      const x = THREE.MathUtils.lerp(-1.2, -3, t);
      const y = THREE.MathUtils.lerp(0.8, 0, t * t);
      const z = THREE.MathUtils.lerp(2, 4, t);
      
      dummy.position.set(x, y, z);
      const scale = (1 - t) * 0.1;
      dummy.scale.set(scale, scale, scale);
      dummy.updateMatrix();
      mesh.current!.setMatrixAt(i, dummy.matrix);
    });
    mesh.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, count]}>
      <sphereGeometry args={[1, 16, 16]} />
      <meshBasicMaterial color="#00ff00" transparent opacity={0.8} />
    </instancedMesh>
  );
};

// Speed Lines for Driving Mode
const SpeedLines = () => {
  const count = 50;
  const mesh = useRef<THREE.InstancedMesh>(null);
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const lines = useMemo(() => {
    return new Array(count).fill(0).map(() => ({
      x: (Math.random() - 0.5) * 10,
      y: (Math.random() - 0.5) * 5,
      z: Math.random() * 20 - 10,
      speed: Math.random() * 0.5 + 0.5
    }));
  }, []);

  useFrame(() => {
    if (!mesh.current) return;
    lines.forEach((line, i) => {
      line.z += line.speed;
      if (line.z > 10) line.z = -10;
      dummy.position.set(line.x, line.y, line.z);
      dummy.scale.set(0.05, 0.05, 2);
      dummy.updateMatrix();
      mesh.current!.setMatrixAt(i, dummy.matrix);
    });
    mesh.current.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, count]}>
      <boxGeometry args={[1, 1, 1]} />
      <meshBasicMaterial color="#fff" transparent opacity={0.3} />
    </instancedMesh>
  );
};

const CarBatteryView: React.FC<CarBatteryViewProps> = ({ car, battery }) => {
  const [viewState, setViewState] = useState<ViewState>('charging');
  const [selectedCell, setSelectedCell] = useState<BatteryCellDetail | null>(null);

  // Fix: Force resize event on mount to ensure Canvas renders correctly inside Modal
  useEffect(() => {
    const timer = setTimeout(() => {
      window.dispatchEvent(new Event('resize'));
    }, 300); // Delay to ensure Modal animation is complete
    return () => clearTimeout(timer);
  }, []);

  return (
    <div style={{ background: '#000', borderRadius: '12px', overflow: 'hidden', display: 'flex', flexDirection: 'column', height: '100%' }}>
      
      {/* Top 3D View Area */}
      <div style={{ flex: 1, position: 'relative', background: 'radial-gradient(circle at center, #1a2333 0%, #000000 100%)', width: '100%', overflow: 'hidden' }}>
         <Canvas 
            style={{ width: '100%', height: '100%', position: 'absolute', top: 0, left: 0 }}
            shadows 
            dpr={[1, 2]} 
            camera={{ position: [4, 3, 5], fov: 45 }}
            resize={{ debounce: 0 }}
            onPointerMissed={() => setSelectedCell(null)}
         >
           <PerspectiveCamera makeDefault position={[4, 3, 5]} />
           <OrbitControls 
              enablePan={false} 
              maxPolarAngle={Math.PI / 2}
              autoRotate={viewState === 'charging' || viewState === 'stopped'}
              autoRotateSpeed={1}
           />
           
           <ambientLight intensity={0.5} />
           <pointLight position={[10, 10, 10]} intensity={1} color={viewState === 'low_power' ? "#ff0000" : "#05f2c7"} />
           <pointLight position={[-10, -5, -10]} intensity={0.5} color="#0055ff" />
           
           <Stars radius={100} depth={50} count={2000} factor={4} saturation={0} fade />
           
           <CarModel viewState={viewState} />
           <BatteryPack 
              viewState={viewState} 
              onCellClick={(id) => setSelectedCell(getCellDetail(id))}
           />
           {viewState === 'charging' && <ChargingStream />}
           {viewState === 'driving' && <SpeedLines />}
           
           {/* Floor Grid */}
           <gridHelper args={[20, 20, 0x222222, 0x111111]} position={[0, -1, 0]} />
           
           <EffectComposer disableNormalPass>
             <Bloom luminanceThreshold={0.5} mipmapBlur intensity={viewState === 'low_power' ? 3 : 2} radius={0.6} />
           </EffectComposer>
         </Canvas>
         
         <div style={{ position: 'absolute', top: 20, left: 20, pointerEvents: 'none' }}>
            <Title level={3} style={{ color: '#fff', margin: 0 }}>{car.brand} {car.model}</Title>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
               {viewState === 'low_power' ? <AlertOutlined style={{ color: '#ff4d4f' }} /> : <ThunderboltOutlined style={{ color: '#05f2c7' }} />}
               <Text style={{ color: '#aaa' }}>{battery.soh}% Healthy • {battery.cycles} Cycles</Text>
            </div>
         </div>

         {/* Cell Detail Overlay (HUD Style) */}
         {selectedCell && (
            <div style={{ 
              position: 'absolute', 
              top: '50%', 
              left: '50%', 
              transform: 'translate(-50%, -50%)',
              background: 'rgba(0, 0, 0, 0.85)',
              border: '1px solid #05f2c7',
              borderRadius: '8px',
              padding: '24px',
              width: '320px',
              backdropFilter: 'blur(10px)',
              boxShadow: '0 0 30px rgba(5, 242, 199, 0.3)',
              zIndex: 100,
              pointerEvents: 'auto'
            }}>
               <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
                  <Title level={4} style={{ color: '#fff', margin: 0 }}>Cell #{selectedCell.id}</Title>
                  <Button type="text" icon={<CloseOutlined style={{ color: '#fff' }} />} onClick={() => setSelectedCell(null)} />
               </div>
               
               <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                     <Text style={{ color: '#aaa' }}>Status</Text>
                     <Tag color={selectedCell.status === 'Normal' ? 'success' : selectedCell.status === 'Warning' ? 'warning' : 'error'}>
                        {selectedCell.status}
                     </Tag>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                     <Text style={{ color: '#aaa' }}>Voltage</Text>
                     <Text style={{ color: '#05f2c7' }}>{selectedCell.voltage.toFixed(2)} V</Text>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                     <Text style={{ color: '#aaa' }}>Temp</Text>
                     <Text style={{ color: '#fff' }}>{selectedCell.temperature.toFixed(1)} °C</Text>
                  </div>
                  <div style={{ height: 1, background: 'rgba(255,255,255,0.1)', margin: '4px 0' }} />
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                     <Text style={{ color: '#aaa' }}>Manufacturer</Text>
                     <Text style={{ color: '#fff' }}>{selectedCell.manufacturer}</Text>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                     <Text style={{ color: '#aaa' }}>Date</Text>
                     <Text style={{ color: '#fff' }}>{selectedCell.productionDate}</Text>
                  </div>
                  
                  <div style={{ marginTop: 8, padding: '8px', background: 'rgba(255,255,255,0.05)', borderRadius: '4px' }}>
                     <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                        <SafetyCertificateOutlined style={{ color: '#05f2c7' }} />
                        <Text style={{ color: '#05f2c7', fontSize: '12px' }}>Blockchain Verified</Text>
                     </div>
                     <Text style={{ color: '#666', fontSize: '10px', display: 'block', marginBottom: 4 }}>{selectedCell.traceCode}</Text>
                     <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                        <BlockOutlined style={{ color: '#aaa', fontSize: '10px' }} />
                        <Text style={{ color: '#aaa', fontSize: '10px' }}>Provider: {selectedCell.blockchainProvider}</Text>
                     </div>
                  </div>
               </div>
            </div>
         )}

         {/* View State Switcher */}
         <div style={{ position: 'absolute', top: 20, right: 20 }}>
            <Radio.Group 
              value={viewState} 
              onChange={(e) => setViewState(e.target.value)} 
              buttonStyle="solid"
              size="small"
            >
              <Radio.Button value="charging"><ThunderboltOutlined /> Charging</Radio.Button>
              <Radio.Button value="driving"><CarOutlined /> Driving</Radio.Button>
              <Radio.Button value="stopped"><PauseCircleOutlined /> Stopped</Radio.Button>
              <Radio.Button value="low_power"><WarningOutlined /> Low Bat</Radio.Button>
            </Radio.Group>
         </div>
      </div>

      {/* Bottom Control Panel */}
      <div style={{ background: '#141414', padding: '24px', borderTop: '1px solid #333', flexShrink: 0 }}>
         <Row gutter={48} align="middle">
            {/* Left: Charging Status */}
            <Col xs={24} md={8}>
               <Text style={{ color: '#aaa', fontSize: '14px' }}>
                 {viewState === 'charging' ? 'Charging Limit: 100%' : 'Status Monitor'}
               </Text>
               <Title level={2} style={{ color: '#fff', margin: '8px 0 4px 0' }}>
                 {viewState === 'charging' ? '+45 kWh' : viewState === 'driving' ? '85 km/h' : viewState === 'low_power' ? '12%' : 'Parked'} 
                 <span style={{ fontSize: '16px', color: '#666', fontWeight: 400 }}>
                   {viewState === 'charging' ? ' added' : viewState === 'driving' ? ' speed' : viewState === 'low_power' ? ' battery' : ''}
                 </span>
               </Title>
               
               {/* Progress Bar */}
               <div style={{ marginTop: 16 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                     <Text style={{ color: '#fff' }}>Current State</Text>
                     <Text style={{ color: viewState === 'low_power' ? '#ff4d4f' : '#05f2c7', textTransform: 'capitalize' }}>
                       {viewState.replace('_', ' ')}
                     </Text>
                  </div>
                  <Progress 
                    percent={viewState === 'low_power' ? 12 : 72} 
                    strokeColor={viewState === 'low_power' ? '#ff4d4f' : { '0%': '#108ee9', '100%': '#87d068' }} 
                    trailColor="#333"
                    status={viewState === 'low_power' ? 'exception' : 'active'}
                    showInfo={false}
                    strokeWidth={8}
                  />
               </div>
            </Col>

            {/* Middle: Current Control */}
            <Col xs={24} md={8} style={{ textAlign: 'center' }}>
               <div style={{ 
                 background: '#1f1f1f', 
                 padding: '16px', 
                 borderRadius: '12px',
                 display: 'flex',
                 alignItems: 'center',
                 justifyContent: 'space-between',
                 opacity: viewState === 'charging' ? 1 : 0.5,
                 pointerEvents: viewState === 'charging' ? 'auto' : 'none'
               }}>
                  <Button shape="circle" icon={<span style={{ fontSize: 20 }}>-</span>} ghost style={{ borderColor: '#666' }} />
                  <div>
                     <div style={{ fontSize: '24px', fontWeight: 'bold', color: '#fff' }}>32 A</div>
                     <div style={{ color: '#666', fontSize: '12px' }}>Max Current</div>
                  </div>
                  <Button shape="circle" icon={<span style={{ fontSize: 20 }}>+</span>} ghost style={{ borderColor: '#666' }} />
               </div>
               <div style={{ marginTop: 16 }}>
                  <Button block size="large" style={{ background: '#333', borderColor: '#333', color: '#aaa' }}>
                     Unlock Charge Port
                  </Button>
               </div>
            </Col>

            {/* Right: Quick Actions */}
            <Col xs={24} md={8}>
               <Row gutter={[16, 16]}>
                  <Col xs={12} sm={6} style={{ textAlign: 'center' }}>
                     <Button shape="circle" size="large" icon={<LockOutlined />} style={{ background: '#1f1f1f', borderColor: '#333', color: '#fff' }} />
                     <div style={{ color: '#666', fontSize: '12px', marginTop: 8 }}>Lock</div>
                  </Col>
                  <Col xs={12} sm={6} style={{ textAlign: 'center' }}>
                     <Button shape="circle" size="large" icon={<UnlockOutlined />} style={{ background: '#1f1f1f', borderColor: '#333', color: '#fff' }} />
                     <div style={{ color: '#666', fontSize: '12px', marginTop: 8 }}>Unlock</div>
                  </Col>
                  <Col xs={12} sm={6} style={{ textAlign: 'center' }}>
                     <Button shape="circle" size="large" icon={<ThunderboltOutlined />} style={{ background: viewState === 'charging' ? '#05f2c7' : '#1f1f1f', borderColor: viewState === 'charging' ? '#05f2c7' : '#333', color: viewState === 'charging' ? '#000' : '#fff' }} />
                     <div style={{ color: '#fff', fontSize: '12px', marginTop: 8 }}>Stop</div>
                  </Col>
                  <Col xs={12} sm={6} style={{ textAlign: 'center' }}>
                     <Button shape="circle" size="large" icon={<WarningOutlined />} style={{ background: '#1f1f1f', borderColor: '#333', color: '#fff' }} />
                     <div style={{ color: '#666', fontSize: '12px', marginTop: 8 }}>Flash</div>
                  </Col>
               </Row>
            </Col>
         </Row>
      </div>
    </div>
  );
};

export default CarBatteryView;
