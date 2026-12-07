import { Suspense, useMemo } from 'react'
import { Canvas } from '@react-three/fiber'
import { ContactShadows, Environment, OrbitControls } from '@react-three/drei'
import * as THREE from 'three'

function House() {
  const roofGeometry = useMemo(() => {
    const shape = new THREE.Shape()
    shape.moveTo(-1.35, 0)
    shape.lineTo(0, 1.15)
    shape.lineTo(1.35, 0)
    shape.closePath()
    return new THREE.ExtrudeGeometry(shape, { depth: 2.45, bevelEnabled: false })
  }, [])

  return (
    <group position={[0, -0.5, 0]}>
      <mesh position={[0, -0.1, 0]} receiveShadow>
        <boxGeometry args={[5.2, 0.22, 4.1]} />
        <meshStandardMaterial color="#d5c9b3" />
      </mesh>
      <mesh position={[0, 1.05, 0]} castShadow receiveShadow>
        <boxGeometry args={[3.25, 2.1, 2.5]} />
        <meshStandardMaterial color="#e9e1d3" roughness={0.82} />
      </mesh>
      <mesh geometry={roofGeometry} position={[0, 2.1, -1.225]} castShadow>
        <meshStandardMaterial color="#51483c" roughness={0.88} />
      </mesh>
      <mesh position={[1.92, 0.67, -0.05]} castShadow>
        <boxGeometry args={[1.1, 1.5, 1.85]} />
        <meshStandardMaterial color="#d4c7b1" roughness={0.84} />
      </mesh>
      <mesh position={[0, 0.56, 1.264]} castShadow>
        <boxGeometry args={[0.66, 1.28, 0.05]} />
        <meshStandardMaterial color="#786552" roughness={0.74} />
      </mesh>
      {[-1.02, 0.98].map((x) => (
        <mesh key={x} position={[x, 1.18, 1.267]}>
          <boxGeometry args={[0.7, 0.76, 0.06]} />
          <meshStandardMaterial color="#a8bfbd" metalness={0.22} roughness={0.2} />
        </mesh>
      ))}
      <mesh position={[1.92, 0.76, 0.89]}>
        <boxGeometry args={[0.55, 0.55, 0.06]} />
        <meshStandardMaterial color="#a8bfbd" metalness={0.22} roughness={0.2} />
      </mesh>
      <mesh position={[-0.1, 0.03, 1.67]} receiveShadow>
        <boxGeometry args={[1.55, 0.08, 0.78]} />
        <meshStandardMaterial color="#c6b89f" />
      </mesh>
      {[-2.15, 2.15].map((x) => (
        <group key={x} position={[x, 0.12, -1.55]}>
          <mesh castShadow><cylinderGeometry args={[0.09, 0.17, 0.42, 8]} /><meshStandardMaterial color="#7d8460" /></mesh>
          <mesh position={[0, 0.42, 0]} castShadow><icosahedronGeometry args={[0.32, 1]} /><meshStandardMaterial color="#748064" roughness={1} /></mesh>
        </group>
      ))}
      <mesh position={[0, -0.27, 0]} receiveShadow rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[200, 200]} />
        <meshStandardMaterial color="#c8c0b0" />
      </mesh>
    </group>
  )
}

function SceneFallback() {
  return <div className="scene-fallback" role="status">Preparing your view…</div>
}

export default function HouseScene() {
  return (
    <div className="house-scene" aria-label="Interactive 3D architectural model. Drag to rotate and scroll to zoom.">
      <Suspense fallback={<SceneFallback />}>
        <Canvas
          shadows="percentage"
          fallback={<SceneFallback />}
          dpr={[1, 1.5]}
          camera={{ position: [7, 5, 8], fov: 36 }}
          gl={{ antialias: true, powerPreference: 'low-power' }}
          onCreated={({ gl }) => { gl.setClearColor('#e8e4da') }}
        >
          <ambientLight intensity={0.75} />
          <directionalLight position={[5, 8, 4]} intensity={2.1} castShadow shadow-mapSize={[1024, 1024]} />
          <House />
          <ContactShadows position={[0, -0.28, 0]} opacity={0.25} scale={12} blur={2.5} far={5} />
          <Environment preset="city" />
          <OrbitControls enablePan={false} minDistance={6} maxDistance={13} minPolarAngle={0.7} maxPolarAngle={1.45} />
        </Canvas>
      </Suspense>
      <div className="scene-hint"><span className="drag-icon">↻</span> Drag to explore</div>
    </div>
  )
}
