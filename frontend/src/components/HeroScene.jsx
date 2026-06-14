import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Sphere, Box, Torus, MeshDistortMaterial, Float, Stars } from '@react-three/drei'
import * as THREE from 'three'

function FloatingFruit({ position, color, shape, speed = 1, distort = 0.3 }) {
  const meshRef = useRef()
  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = Math.sin(state.clock.elapsedTime * speed * 0.4) * 0.3
      meshRef.current.rotation.y += 0.008 * speed
      meshRef.current.rotation.z = Math.cos(state.clock.elapsedTime * speed * 0.3) * 0.2
    }
  })

  return (
    <Float speed={speed * 1.5} rotationIntensity={0.5} floatIntensity={1.5} floatingRange={[-0.5, 0.5]}>
      <mesh ref={meshRef} position={position} castShadow>
        {shape === 'apple' && <Sphere args={[0.7, 32, 32]}><MeshDistortMaterial color={color} distort={distort} speed={2} roughness={0.1} metalness={0.2} /></Sphere>}
        {shape === 'banana' && <Box args={[0.5, 1.2, 0.5]}><MeshDistortMaterial color={color} distort={0.2} speed={1.5} roughness={0.2} metalness={0.1} /></Box>}
        {shape === 'orange' && <Sphere args={[0.65, 32, 32]}><MeshDistortMaterial color={color} distort={0.15} speed={1.8} roughness={0.3} metalness={0.05} /></Sphere>}
        {shape === 'torus' && <Torus args={[0.5, 0.2, 16, 100]}><MeshDistortMaterial color={color} distort={0.4} speed={2.5} roughness={0.05} metalness={0.5} /></Torus>}
      </mesh>
    </Float>
  )
}

function ParticleField() {
  const count = 150
  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 20
      pos[i * 3 + 1] = (Math.random() - 0.5) * 20
      pos[i * 3 + 2] = (Math.random() - 0.5) * 20
    }
    return pos
  }, [])

  const particlesRef = useRef()
  useFrame((state) => {
    if (particlesRef.current) {
      particlesRef.current.rotation.y = state.clock.elapsedTime * 0.02
      particlesRef.current.rotation.x = state.clock.elapsedTime * 0.01
    }
  })

  return (
    <points ref={particlesRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial size={0.05} color="#00ff88" transparent opacity={0.6} sizeAttenuation />
    </points>
  )
}

function MouseTracker() {
  const groupRef = useRef()
  useFrame((state) => {
    if (groupRef.current) {
      const x = state.mouse.x * 0.5
      const y = state.mouse.y * 0.3
      groupRef.current.rotation.y += (x - groupRef.current.rotation.y) * 0.05
      groupRef.current.rotation.x += (-y - groupRef.current.rotation.x) * 0.05
    }
  })

  return (
    <group ref={groupRef}>
      <FloatingFruit position={[-3, 1, 0]} color="#ff3333" shape="apple" speed={0.8} />
      <FloatingFruit position={[3, -0.5, -1]} color="#ffcc00" shape="banana" speed={1.2} />
      <FloatingFruit position={[0, 2, -2]} color="#ff8800" shape="orange" speed={0.6} distort={0.15} />
      <FloatingFruit position={[-2, -2, 0.5]} color="#00ff88" shape="torus" speed={1.5} distort={0.5} />
      <FloatingFruit position={[2.5, 2, 1]} color="#a855f7" shape="apple" speed={1.1} distort={0.25} />
      <FloatingFruit position={[-3.5, -0.5, -1]} color="#00d4ff" shape="torus" speed={0.9} distort={0.35} />
    </group>
  )
}

export default function HeroScene() {
  return (
    <Canvas
      camera={{ position: [0, 0, 8], fov: 60 }}
      style={{ width: '100%', height: '100%' }}
      gl={{ antialias: true, alpha: true }}
    >
      <ambientLight intensity={0.3} />
      <directionalLight position={[10, 10, 5]} intensity={1.5} color="#00ff88" />
      <directionalLight position={[-10, -5, -5]} intensity={0.5} color="#00d4ff" />
      <pointLight position={[0, 0, 5]} intensity={1} color="#a855f7" />
      <Stars radius={100} depth={50} count={3000} factor={4} saturation={0} fade speed={1} />
      <ParticleField />
      <MouseTracker />
    </Canvas>
  )
}
