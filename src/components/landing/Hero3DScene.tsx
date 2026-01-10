import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Sphere, RoundedBox, Text, Center } from "@react-three/drei";
import * as THREE from "three";

// Glowing Dollar Sign
function DollarSign({ position, scale = 1 }: { position: [number, number, number]; scale?: number }) {
  const meshRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.5;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.4} floatIntensity={1.5}>
      <group ref={meshRef} position={position} scale={scale}>
        <Center>
          <Text
            fontSize={1.5}
            fontWeight={700}
          >
            $
            <meshStandardMaterial
              color="#00FF88"
              emissive="#00FF88"
              emissiveIntensity={0.8}
              metalness={0.9}
              roughness={0.1}
            />
          </Text>
        </Center>
        {/* Glow effect */}
        <Sphere args={[0.8, 16, 16]} position={[0, 0, -0.2]}>
          <meshStandardMaterial
            color="#00FF88"
            transparent
            opacity={0.15}
            emissive="#00FF88"
            emissiveIntensity={0.5}
          />
        </Sphere>
      </group>
    </Float>
  );
}

// Glowing Rupee Sign
function RupeeSign({ position, scale = 1 }: { position: [number, number, number]; scale?: number }) {
  const meshRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.4;
    }
  });

  return (
    <Float speed={2.5} rotationIntensity={0.5} floatIntensity={1.2}>
      <group ref={meshRef} position={position} scale={scale}>
        <Center>
          <Text
            fontSize={1.5}
            fontWeight={700}
          >
            ₹
            <meshStandardMaterial
              color="#FFB800"
              emissive="#FFB800"
              emissiveIntensity={0.8}
              metalness={0.9}
              roughness={0.1}
            />
          </Text>
        </Center>
        {/* Glow effect */}
        <Sphere args={[0.8, 16, 16]} position={[0, 0, -0.2]}>
          <meshStandardMaterial
            color="#FFB800"
            transparent
            opacity={0.15}
            emissive="#FFB800"
            emissiveIntensity={0.5}
          />
        </Sphere>
      </group>
    </Float>
  );
}

// Money Bag
function MoneyBag({ position }: { position: [number, number, number] }) {
  const meshRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.2;
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.3} floatIntensity={1}>
      <group ref={meshRef} position={position}>
        {/* Bag body */}
        <Sphere args={[0.9, 32, 32]} position={[0, -0.2, 0]}>
          <MeshDistortMaterial
            color="#10B981"
            metalness={0.4}
            roughness={0.3}
            distort={0.15}
            speed={2}
            emissive="#10B981"
            emissiveIntensity={0.3}
          />
        </Sphere>
        {/* Bag tie */}
        <mesh position={[0, 0.5, 0]}>
          <cylinderGeometry args={[0.3, 0.5, 0.3, 16]} />
          <meshStandardMaterial color="#047857" metalness={0.5} roughness={0.3} />
        </mesh>
        {/* Dollar sign on bag */}
        <Center position={[0, -0.2, 0.9]}>
          <Text fontSize={0.5} fontWeight={700}>
            $
            <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={0.5} />
          </Text>
        </Center>
      </group>
    </Float>
  );
}

// Glowing Gold Coin
function GoldCoin({ position, scale = 1 }: { position: [number, number, number]; scale?: number }) {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.elapsedTime * 1;
      meshRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
    }
  });

  return (
    <Float speed={2.5} rotationIntensity={0.4} floatIntensity={1.5}>
      <group position={position} scale={scale}>
        <mesh ref={meshRef}>
          <cylinderGeometry args={[0.7, 0.7, 0.15, 32]} />
          <meshStandardMaterial 
            color="#FFD700" 
            metalness={1} 
            roughness={0.1}
            emissive="#FFB800"
            emissiveIntensity={0.4}
          />
        </mesh>
        {/* Coin glow */}
        <Sphere args={[0.9, 16, 16]}>
          <meshStandardMaterial
            color="#FFD700"
            transparent
            opacity={0.1}
            emissive="#FFB800"
            emissiveIntensity={0.3}
          />
        </Sphere>
      </group>
    </Float>
  );
}

// Credit Card
function CreditCard({ position, rotation }: { position: [number, number, number]; rotation?: [number, number, number] }) {
  const meshRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.3) * 0.15 + (rotation?.[1] || 0);
    }
  });

  return (
    <Float speed={2} rotationIntensity={0.3} floatIntensity={1}>
      <group ref={meshRef} position={position} rotation={rotation}>
        <RoundedBox args={[2.8, 1.7, 0.1]} radius={0.12}>
          <meshStandardMaterial 
            color="#1a1a3e" 
            metalness={0.95} 
            roughness={0.1}
            emissive="#00D4FF"
            emissiveIntensity={0.1}
          />
        </RoundedBox>
        {/* Card chip */}
        <RoundedBox args={[0.45, 0.35, 0.03]} radius={0.03} position={[-0.8, 0.25, 0.06]}>
          <meshStandardMaterial 
            color="#FFB800" 
            metalness={1} 
            roughness={0.1}
            emissive="#FFB800"
            emissiveIntensity={0.5}
          />
        </RoundedBox>
        {/* Card stripe */}
        <mesh position={[0, -0.45, 0.06]}>
          <boxGeometry args={[2.2, 0.18, 0.02]} />
          <meshStandardMaterial 
            color="#00D4FF" 
            metalness={0.8} 
            roughness={0.2}
            emissive="#00D4FF"
            emissiveIntensity={0.6}
          />
        </mesh>
        {/* Card glow */}
        <RoundedBox args={[3, 1.9, 0.05]} radius={0.15} position={[0, 0, -0.1]}>
          <meshStandardMaterial
            color="#00D4FF"
            transparent
            opacity={0.1}
            emissive="#00D4FF"
            emissiveIntensity={0.3}
          />
        </RoundedBox>
      </group>
    </Float>
  );
}

// Trending Chart
function TrendingChart({ position }: { position: [number, number, number] }) {
  const groupRef = useRef<THREE.Group>(null);
  
  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.children.forEach((child, i) => {
        if (child instanceof THREE.Mesh && i < 5) {
          const baseScale = [0.6, 1, 1.5, 1.2, 2][i] || 1;
          child.scale.y = baseScale + Math.sin(state.clock.elapsedTime * 2 + i) * 0.2;
        }
      });
    }
  });

  const barHeights = [0.6, 1, 1.5, 1.2, 2];
  const colors = ["#00D4FF", "#00B4D8", "#0096C7", "#0077B6", "#10B981"];

  return (
    <Float speed={1.5} floatIntensity={0.8}>
      <group ref={groupRef} position={position}>
        {barHeights.map((height, i) => (
          <RoundedBox
            key={i}
            args={[0.3, height, 0.3]}
            radius={0.05}
            position={[i * 0.4 - 0.8, height / 2 - 0.5, 0]}
          >
            <meshStandardMaterial 
              color={colors[i]} 
              metalness={0.5} 
              roughness={0.3}
              emissive={colors[i]}
              emissiveIntensity={0.4}
            />
          </RoundedBox>
        ))}
        {/* Trend line */}
        <mesh position={[0, 0.8, 0.25]}>
          <boxGeometry args={[2, 0.05, 0.05]} />
          <meshStandardMaterial 
            color="#10B981" 
            emissive="#10B981" 
            emissiveIntensity={1}
          />
        </mesh>
      </group>
    </Float>
  );
}

// Diamond Gem
function DiamondGem({ position }: { position: [number, number, number] }) {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.7;
      meshRef.current.rotation.z = Math.sin(state.clock.elapsedTime) * 0.15;
    }
  });

  return (
    <Float speed={3} rotationIntensity={0.5} floatIntensity={2}>
      <group position={position}>
        <mesh ref={meshRef}>
          <octahedronGeometry args={[0.6, 0]} />
          <meshStandardMaterial
            color="#00D4FF"
            metalness={1}
            roughness={0.05}
            transparent
            opacity={0.9}
            emissive="#00D4FF"
            emissiveIntensity={0.6}
          />
        </mesh>
        {/* Glow */}
        <Sphere args={[0.8, 16, 16]}>
          <meshStandardMaterial
            color="#00D4FF"
            transparent
            opacity={0.15}
            emissive="#00D4FF"
            emissiveIntensity={0.5}
          />
        </Sphere>
      </group>
    </Float>
  );
}

function Scene() {
  return (
    <>
      {/* Enhanced Lighting for glow effects */}
      <ambientLight intensity={0.4} />
      <directionalLight position={[10, 10, 5]} intensity={1.5} color="#ffffff" />
      <pointLight position={[-10, -10, -5]} intensity={1} color="#FFB800" />
      <pointLight position={[10, -10, 5]} intensity={0.8} color="#00D4FF" />
      <pointLight position={[0, 10, 5]} intensity={0.6} color="#10B981" />
      <spotLight position={[0, 15, 0]} intensity={1} angle={0.6} penumbra={0.5} color="#FF6B9D" />

      {/* LEFT SIDE - 3D Elements */}
      {/* <DollarSign position={[-16, 2, 0]} scale={1.2} /> */}
      {/* <RupeeSign position={[-10, -1.5, 1]} scale={1} /> */}
      {/* <MoneyBag position={[-13, 0, 0.5]} /> */}
      <DiamondGem position={[-7, 1.5, 5]} />
      <TrendingChart position={[-6.5, -2.8, 6]} />

      {/* <GoldCoin position={[-5, -3, 0.5]} scale={1.2} /> */}
      {/* <CreditCard position={[-17, -0.5, -1]} rotation={[0.2, 0.4, -0.1]} /> */}

      {/* RIGHT SIDE - 3D Elements */}
      {/* <DollarSign position={[6, -1, 2]} scale={1} /> */}
      {/* <RupeeSign position={[5.5, 2.5, 7]} scale={1.3} /> */}
      <TrendingChart position={[6.5, -2.8, 6]} />
      {/* <GoldCoin position={[5, 0.5, 1]} scale={0.9} /> */}
      <DiamondGem position={[7, 1.5, 5]} />
      {/* <CreditCard position={[6, -0.5, -1]} rotation={[-0.1, -0.3, 0.1]} /> */}
    </>
  );
}

export function Hero3DScene() {
  return (
    <div className="absolute inset-0  pointer-events-none">
      <Canvas
        camera={{ position: [0, 0, 12], fov: 80 }}
        style={{ background: "transparent" }}
        dpr={[1, 2]}
      >
        <Scene />
      </Canvas>
    </div>
  );
}
