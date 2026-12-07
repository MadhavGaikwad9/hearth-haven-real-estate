import { Suspense, useEffect, useMemo, useRef } from 'react'
import { Canvas } from '@react-three/fiber'
import { CameraControls, ContactShadows, Environment } from '@react-three/drei'
import { FLOOR_COUNT, TOWERS } from '../../shared/apartments'

const FLOOR_HEIGHT = 1.28

function FloorLevel({ towerId, floor, selectedTower, selectedFloor, hoveredFloor, onSelect, onHover }) {
  const active = selectedTower === towerId && selectedFloor === floor
  const hovered = selectedTower === towerId && hoveredFloor === floor
  const facadeColor = active ? '#d9c69a' : hovered ? '#b7c3ac' : '#d9d8d0'
  const glassColor = active ? '#b8cdbf' : '#617c7c'

  return (
    <group
      position={[0, (floor - 1) * FLOOR_HEIGHT, 0]}
      onPointerOver={(event) => { event.stopPropagation(); onHover(floor) }}
      onPointerOut={(event) => { event.stopPropagation(); onHover(null) }}
      onClick={(event) => { event.stopPropagation(); onSelect(towerId, floor) }}
    >
      <mesh position={[0, FLOOR_HEIGHT / 2, 0]} castShadow receiveShadow>
        <boxGeometry args={[3.15, FLOOR_HEIGHT - 0.1, 2.55]} />
        <meshStandardMaterial color={facadeColor} roughness={0.78} />
      </mesh>
      <mesh position={[0, 0.13, 1.34]} castShadow receiveShadow>
        <boxGeometry args={[3.4, 0.12, 0.72]} />
        <meshStandardMaterial color="#b4a98f" roughness={0.7} />
      </mesh>
      <mesh position={[0, 0.62, 1.62]}>
        <boxGeometry args={[3.05, 0.64, 0.035]} />
        <meshStandardMaterial color="#737b70" metalness={0.5} roughness={0.28} />
      </mesh>
      {[-1.12, 0, 1.12].map((x) => (
        <mesh key={x} position={[x, 0.68, 1.31]}>
          <boxGeometry args={[0.78, 0.78, 0.045]} />
          <meshStandardMaterial color={glassColor} metalness={0.18} roughness={0.2} />
        </mesh>
      ))}
      <mesh position={[-1.54, 0.66, 0]}>
        <boxGeometry args={[0.04, 0.94, 2.1]} />
        <meshStandardMaterial color="#a8a99d" roughness={0.85} />
      </mesh>
      <mesh position={[1.54, 0.66, 0]}>
        <boxGeometry args={[0.04, 0.94, 2.1]} />
        <meshStandardMaterial color="#a8a99d" roughness={0.85} />
      </mesh>
      {active && <mesh position={[0, 0.62, 1.66]}>
        <boxGeometry args={[3.32, 1.04, 0.025]} />
        <meshBasicMaterial color="#f0d7a4" transparent opacity={0.22} depthWrite={false} />
      </mesh>}
    </group>
  )
}

function Tower({ tower, selectedTower, selectedFloor, hoveredFloor, onSelect, onHover }) {
  const selected = tower.id === selectedTower
  return (
    <group position={[tower.x, 0.35, 0]}>
      <mesh position={[0, -0.02, 0]} receiveShadow>
        <boxGeometry args={[3.42, 0.32, 2.92]} />
        <meshStandardMaterial color="#aaa18e" roughness={0.8} />
      </mesh>
      {Array.from({ length: FLOOR_COUNT }, (_, index) => (
        <FloorLevel
          key={index + 1}
          towerId={tower.id}
          floor={index + 1}
          selectedTower={selectedTower}
          selectedFloor={selectedFloor}
          hoveredFloor={hoveredFloor}
          onSelect={onSelect}
          onHover={(floor) => onHover(tower.id === selectedTower ? floor : null)}
        />
      ))}
      <mesh position={[0, FLOOR_COUNT * FLOOR_HEIGHT + 0.2, 0]} castShadow>
        <boxGeometry args={[3.35, 0.42, 2.88]} />
        <meshStandardMaterial color={selected ? '#b7a982' : '#9d9c8d'} roughness={0.82} />
      </mesh>
      {[-1, 0, 1].map((x) => (
        <mesh key={x} position={[x, FLOOR_COUNT * FLOOR_HEIGHT + 0.62, -0.72]} castShadow>
          <boxGeometry args={[0.07, 0.48, 0.07]} />
          <meshStandardMaterial color="#858b78" />
        </mesh>
      ))}
    </group>
  )
}

function Landscape() {
  const trees = useMemo(() => [
    [-7.3, -3.8], [-6.4, 3.7], [-4.3, -4.2], [-1.6, -4.3],
    [1.4, -4.2], [4.1, -4.4], [6.4, 3.8], [7.2, -2.8],
  ], [])
  return (
    <group>
      <mesh position={[0, -0.12, 0]} receiveShadow>
        <boxGeometry args={[19, 0.2, 13]} />
        <meshStandardMaterial color="#858b70" roughness={1} />
      </mesh>
      <mesh position={[0, 0.01, -3.65]} receiveShadow>
        <boxGeometry args={[13, 0.05, 1.15]} />
        <meshStandardMaterial color="#d4cbb8" roughness={1} />
      </mesh>
      <mesh position={[0, 0.04, 0.45]} receiveShadow>
        <boxGeometry args={[2.8, 0.08, 3.3]} />
        <meshStandardMaterial color="#849a95" roughness={0.24} metalness={0.12} />
      </mesh>
      {trees.map(([x, z], index) => (
        <group key={`${x}-${z}`} position={[x, 0, z]}>
          <mesh position={[0, 0.43, 0]} castShadow>
            <cylinderGeometry args={[0.12, 0.2, 0.9, 8]} />
            <meshStandardMaterial color="#71634d" />
          </mesh>
          <mesh position={[0, 1.18, 0]} castShadow>
            <icosahedronGeometry args={[0.7 + (index % 2) * 0.13, 1]} />
            <meshStandardMaterial color={index % 2 ? '#65745e' : '#77836a'} roughness={1} />
          </mesh>
        </group>
      ))}
      {[-1, 1].map((side) => (
        <mesh key={side} position={[side * 1.1, 0.17, 2.4]} castShadow>
          <boxGeometry args={[0.5, 0.28, 0.5]} />
          <meshStandardMaterial color="#a7a78e" />
        </mesh>
      ))}
    </group>
  )
}

function Scene({ selectedTower, selectedFloor, hoveredFloor, lighting, onSelect, onHover }) {
  const controls = useRef(null)
  const selectedTowerData = TOWERS.find((tower) => tower.id === selectedTower) || TOWERS[0]
  const targetY = 0.35 + (selectedFloor - 1) * FLOOR_HEIGHT + 0.65
  useEffect(() => {
    controls.current?.setLookAt(selectedTowerData.x + 10, targetY + 6, 18, selectedTowerData.x, targetY, 0, true)
  }, [selectedTowerData.x, targetY])

  const lightingSettings = {
    day: { background: '#d9ded8', ambient: 1.15, sun: '#fff3d4', intensity: 2.1, preset: 'city' },
    sunset: { background: '#b5a69c', ambient: 0.75, sun: '#f0a66f', intensity: 1.55, preset: 'sunset' },
    night: { background: '#222c38', ambient: 0.38, sun: '#b5c5e0', intensity: 0.6, preset: 'night' },
  }[lighting]

  return (
    <>
      <color attach="background" args={[lightingSettings.background]} />
      <ambientLight intensity={lightingSettings.ambient} />
      <directionalLight position={[7, 13, 8]} intensity={lightingSettings.intensity} color={lightingSettings.sun} castShadow shadow-mapSize={[1024, 1024]} />
      <Landscape />
      {TOWERS.map((tower) => (
        <Tower
          key={tower.id}
          tower={tower}
          selectedTower={selectedTower}
          selectedFloor={selectedFloor}
          hoveredFloor={hoveredFloor}
          onSelect={onSelect}
          onHover={onHover}
        />
      ))}
      <ContactShadows position={[0, -0.01, 0]} opacity={0.28} scale={22} blur={2.2} far={10} />
      <Environment preset={lightingSettings.preset} />
      <CameraControls ref={controls} makeDefault minDistance={11} maxDistance={34} minPolarAngle={0.35} maxPolarAngle={1.42} dollySpeed={0.8} />
    </>
  )
}

export default function ResidentialScene({ selectedTower, selectedFloor, hoveredFloor, lighting, onSelect, onHover }) {
  return (
    <Canvas
      shadows="percentage"
      dpr={[1, 1.5]}
      camera={{ position: [11, 12, 18], fov: 40 }}
      gl={{ antialias: true, powerPreference: 'low-power' }}
      fallback={<div className="building-scene-loading" role="status">This device could not start the interactive 3D view. Please try another browser or device.</div>}
      aria-label="Interactive 3D view of the Hearth and Haven residential towers"
    >
      <Suspense fallback={null}>
        <Scene
          selectedTower={selectedTower}
          selectedFloor={selectedFloor}
          hoveredFloor={hoveredFloor}
          lighting={lighting}
          onSelect={onSelect}
          onHover={onHover}
        />
      </Suspense>
    </Canvas>
  )
}
