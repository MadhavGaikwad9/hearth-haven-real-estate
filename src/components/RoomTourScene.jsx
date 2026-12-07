import { Suspense, useEffect, useRef } from 'react'
import { Canvas } from '@react-three/fiber'
import { CameraControls, Environment } from '@react-three/drei'
import { ROOM_TOURS } from './roomTourRooms'

function Box({ position, size, color, roughness = 0.85, metalness = 0, transparent = false, opacity = 1, castShadow = true }) {
  return (
    <mesh position={position} castShadow={castShadow} receiveShadow>
      <boxGeometry args={size} />
      <meshStandardMaterial color={color} roughness={roughness} metalness={metalness} transparent={transparent} opacity={opacity} />
    </mesh>
  )
}

function RoomShell({ room }) {
  const floorColor = room === 'bathroom' ? '#b9c3be' : room === 'kitchen' ? '#c8c0af' : room === 'balcony' ? '#a8a99e' : room === 'bedroom' ? '#b5a68e' : '#c4b8a2'
  const wallColor = room === 'bedroom' ? '#ddd4c6' : room === 'bathroom' ? '#d9e0db' : '#e5ded2'

  return (
    <group>
      <Box position={[0, -0.07, 0]} size={[10, 0.14, 10]} color={floorColor} />
      {room === 'balcony' ? (
        <group>
          <Box position={[0, 1.95, 4.92]} size={[7.4, 3.9, 0.12]} color="#9aada9" roughness={0.25} metalness={0.12} transparent opacity={0.42} />
          {[-3.65, 0, 3.65].map((x) => <Box key={x} position={[x, 1.95, 4.92]} size={[0.08, 3.95, 0.14]} color="#777f78" metalness={0.5} />)}
          {[-1, 1].map((side) => (
            <group key={side}>
              <Box position={[side * 4.85, 0.72, 0]} size={[0.16, 1.45, 10]} color="#b4b1a3" />
              <Box position={[side * 4.78, 1.43, 0]} size={[0.18, 0.12, 10]} color="#747b70" metalness={0.45} />
            </group>
          ))}
          <Box position={[0, 1.08, -4.7]} size={[9.6, 0.1, 0.14]} color="#747b70" metalness={0.45} />
          {[-4.5, -2.25, 0, 2.25, 4.5].map((x) => <Box key={x} position={[x, 0.73, -4.7]} size={[0.08, 1.42, 0.12]} color="#788078" metalness={0.4} />)}
          {[-2.25, 0, 2.25].map((x) => <Box key={x} position={[x, 0.73, -4.7]} size={[2.14, 1.25, 0.035]} color="#9db3b5" roughness={0.2} metalness={0.1} transparent opacity={0.28} castShadow={false} />)}
        </group>
      ) : (
        <group>
          <Box position={[0, 2.2, -5]} size={[10, 4.4, 0.12]} color={wallColor} />
          <Box position={[0, 2.2, 5]} size={[10, 4.4, 0.12]} color="#d5cbbd" />
          <Box position={[-5, 2.2, 0]} size={[10, 4.4, 0.12]} color="#d5cbbd" />
          <Box position={[5, 2.2, 0]} size={[10, 4.4, 0.12]} color="#d8cebf" />
          <Box position={[0, 4.4, 0]} size={[10, 0.12, 10]} color="#eae5da" />
          {['living', 'bedroom', 'dining'].includes(room) && (
            <group>
              <Box position={[-3.4, 2.45, -4.9]} size={[2.3, 1.65, 0.04]} color="#758778" roughness={0.75} />
              <Box position={[1.65, 2.35, -4.89]} size={[2.05, 1.45, 0.04]} color="#b5a48a" roughness={0.8} />
            </group>
          )}
        </group>
      )}
    </group>
  )
}

function LivingRoom() {
  return (
    <group>
      <Box position={[-0.3, 0.55, -2.8]} size={[4.2, 0.72, 1.45]} color="#a79986" roughness={0.94} />
      <Box position={[-0.3, 1.2, -3.32]} size={[4.2, 0.68, 0.3]} color="#887b68" roughness={0.94} />
      {[-2.2, 1.6].map((x) => <Box key={x} position={[x, 0.35, -2.76]} size={[0.18, 0.56, 1.2]} color="#746451" />)}
      <Box position={[0.3, 0.48, -0.95]} size={[2.2, 0.12, 1.1]} color="#8d795f" />
      <Box position={[0.3, 0.2, -0.95]} size={[1.1, 0.4, 0.6]} color="#c0ad8e" />
      <Box position={[-3.8, 1.7, -4.88]} size={[1.45, 1.35, 0.04]} color="#a6b8b2" roughness={0.2} metalness={0.12} />
      <Box position={[3.4, 0.46, -4.05]} size={[1.1, 0.9, 0.85]} color="#9b896d" />
      <Box position={[0, 0.22, 1.2]} size={[2.6, 0.08, 1.55]} color="#a99b84" />
    </group>
  )
}

function Bedroom() {
  return (
    <group>
      <Box position={[0.35, 0.52, -2.4]} size={[3.5, 0.72, 4.1]} color="#8f806b" roughness={0.88} />
      <Box position={[0.35, 0.98, -2.28]} size={[3.35, 0.22, 3.78]} color="#e9e3d8" roughness={0.96} />
      <Box position={[0.35, 1.35, -4.48]} size={[3.55, 1.45, 0.18]} color="#776b59" />
      {[-0.55, 1.25].map((x) => (
        <group key={x} position={[x, 0.38, -4.02]}>
          <Box position={[0, 0, 0]} size={[0.72, 0.62, 0.62]} color="#ad9a7e" />
          <mesh position={[0, 0.39, 0]}>
            <cylinderGeometry args={[0.08, 0.08, 0.06, 16]} />
            <meshStandardMaterial color="#e0c58f" emissive="#a27940" emissiveIntensity={0.2} />
          </mesh>
        </group>
      ))}
      <Box position={[-3.7, 0.75, -0.9]} size={[1.5, 1.5, 1.35]} color="#b9a98e" roughness={0.9} />
      <Box position={[2.5, 0.92, 0.3]} size={[1.5, 0.08, 1.2]} color="#806f57" />
      <Box position={[0.35, 1.13, -2.25]} size={[2.3, 0.26, 0.95]} color="#c7b9a2" roughness={0.96} />
    </group>
  )
}

function Kitchen() {
  return (
    <group>
      <Box position={[-0.65, 0.76, -3.88]} size={[5.1, 1.38, 0.88]} color="#827b6e" />
      <Box position={[-0.65, 1.49, -3.85]} size={[5.35, 0.13, 1.02]} color="#ded9ce" roughness={0.35} />
      <Box position={[-0.65, 2.65, -4.45]} size={[5.1, 1.05, 0.46]} color="#b6ae9f" />
      {[-2.3, -0.65, 1].map((x) => <Box key={x} position={[x, 2.65, -4.19]} size={[0.035, 0.92, 0.025]} color="#928a7b" />)}
      <Box position={[-2.05, 1.57, -3.76]} size={[1.25, 0.055, 0.65]} color="#8f9992" roughness={0.25} metalness={0.25} />
      <mesh position={[-2.05, 1.58, -3.76]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.1, 0.035, 8, 16]} />
        <meshStandardMaterial color="#777e77" metalness={0.65} roughness={0.28} />
      </mesh>
      <Box position={[0.35, 1.58, -3.76]} size={[1.15, 0.035, 0.65]} color="#282c29" roughness={0.25} metalness={0.15} />
      {[-0.02, 0.7].map((x) => <mesh key={x} position={[x, 1.61, -3.76]}><cylinderGeometry args={[0.19, 0.19, 0.035, 24]} /><meshStandardMaterial color="#424642" metalness={0.35} roughness={0.28} /></mesh>)}
      <Box position={[3.7, 1.36, -3.8]} size={[1.15, 2.65, 1.05]} color="#bfc2bd" roughness={0.28} metalness={0.18} />
      <Box position={[3.7, 1.45, -3.25]} size={[0.055, 0.95, 0.06]} color="#717872" metalness={0.65} />
      <Box position={[0.25, 0.62, 0.35]} size={[3.55, 1.15, 1.55]} color="#a69b88" />
      <Box position={[0.25, 1.23, 0.35]} size={[3.75, 0.12, 1.72]} color="#ded8ca" roughness={0.35} />
      {[-0.8, 1.1].map((x) => (
        <group key={x} position={[x, 0, 1.65]}>
          <Box position={[0, 0.55, 0]} size={[0.62, 0.14, 0.62]} color="#827664" />
          <Box position={[0, 1.05, -0.24]} size={[0.62, 1.1, 0.12]} color="#827664" />
          {[-0.22, 0.22].map((leg) => <Box key={leg} position={[leg, 0.27, leg]} size={[0.07, 0.54, 0.07]} color="#665d50" />)}
        </group>
      ))}
      <mesh position={[0, 2.14, -3.75]}>
        <cylinderGeometry args={[0.025, 0.025, 0.9, 12]} />
        <meshStandardMaterial color="#8d846f" metalness={0.45} />
      </mesh>
    </group>
  )
}

function Bathroom() {
  return (
    <group>
      <Box position={[-3, 0.43, -3.45]} size={[3.15, 0.75, 1.45]} color="#eeeee8" roughness={0.28} />
      <Box position={[-3, 0.83, -3.45]} size={[2.75, 0.12, 1.12]} color="#d6e0dc" roughness={0.25} />
      <Box position={[-3, 0.91, -3.45]} size={[2.25, 0.04, 0.78]} color="#f4f4ef" roughness={0.18} />
      <Box position={[0.45, 0.72, -3.9]} size={[3.35, 1.25, 0.75]} color="#8d9189" />
      <Box position={[0.45, 1.38, -3.9]} size={[3.5, 0.13, 0.85]} color="#e4e6df" roughness={0.25} />
      <Box position={[0.45, 2.57, -4.82]} size={[2.15, 1.55, 0.06]} color="#9eb7b6" roughness={0.16} metalness={0.16} />
      <mesh position={[0.45, 1.45, -3.78]}>
        <cylinderGeometry args={[0.52, 0.42, 0.1, 32]} />
        <meshStandardMaterial color="#f3f2ec" roughness={0.2} />
      </mesh>
      <mesh position={[0.45, 1.65, -3.82]}>
        <cylinderGeometry args={[0.035, 0.035, 0.42, 12]} />
        <meshStandardMaterial color="#858b84" metalness={0.65} roughness={0.22} />
      </mesh>
      <Box position={[3.05, 0.38, -1.6]} size={[0.9, 0.68, 1.05]} color="#f0f0eb" roughness={0.24} />
      <mesh position={[3.05, 0.77, -1.48]}><cylinderGeometry args={[0.43, 0.43, 0.12, 24]} /><meshStandardMaterial color="#f7f6f1" roughness={0.2} /></mesh>
      <Box position={[3.05, 1.17, -2.04]} size={[0.88, 0.85, 0.3]} color="#f0f0eb" roughness={0.24} />
      <Box position={[-4.55, 2.12, -1.6]} size={[0.06, 3.4, 0.08]} color="#a2aaa4" roughness={0.2} metalness={0.15} transparent opacity={0.34} />
      <Box position={[-4.1, 1.5, -1.65]} size={[0.65, 0.08, 0.08]} color="#a9afa8" metalness={0.55} />
      <Box position={[3.1, 2.6, -4.78]} size={[1.4, 0.08, 0.06]} color="#b3a68f" />
    </group>
  )
}

function DiningChair({ position }) {
  return (
    <group position={position}>
      <Box position={[0, 0.62, 0]} size={[0.72, 0.14, 0.72]} color="#8f8068" />
      <Box position={[0, 1.06, -0.29]} size={[0.72, 0.9, 0.12]} color="#8f8068" />
      {[-0.26, 0.26].map((x) => [-0.24, 0.24].map((z) => <Box key={`${x}-${z}`} position={[x, 0.29, z]} size={[0.08, 0.58, 0.08]} color="#665a48" />))}
    </group>
  )
}

function DiningRoom() {
  return (
    <group>
      <Box position={[0, 0.88, -1.9]} size={[3.55, 0.16, 2.25]} color="#8c775d" roughness={0.55} />
      {[-1.42, 1.42].map((x) => [-2.7, -1.1].map((z) => <Box key={`${x}-${z}`} position={[x, 0.43, z]} size={[0.13, 0.82, 0.13]} color="#6e604c" />))}
      {[[-2.15, -1.9, 0], [2.15, -1.9, Math.PI], [-0.2, -3.4, Math.PI / 2], [-0.2, -0.4, -Math.PI / 2]].map(([x, z, rotation]) => (
        <group key={`${x}-${z}`} rotation={[0, rotation, 0]}><DiningChair position={[x, 0, z]} /></group>
      ))}
      <mesh position={[0, 1.04, -1.9]}><cylinderGeometry args={[0.24, 0.32, 0.24, 20]} /><meshStandardMaterial color="#c1b196" /></mesh>
      <mesh position={[0, 2.5, -1.9]}><cylinderGeometry args={[0.65, 0.65, 0.08, 32]} /><meshStandardMaterial color="#c9b894" emissive="#b39a69" emissiveIntensity={0.12} /></mesh>
      <mesh position={[0, 3.45, -1.9]}><cylinderGeometry args={[0.025, 0.025, 1.8, 12]} /><meshStandardMaterial color="#80745e" metalness={0.4} /></mesh>
    </group>
  )
}

function Balcony() {
  return (
    <group>
      <Box position={[-3.45, 0.22, -3.7]} size={[1.45, 0.4, 1.15]} color="#8d7860" />
      <mesh position={[-3.45, 0.68, -3.7]} castShadow><icosahedronGeometry args={[0.64, 1]} /><meshStandardMaterial color="#78846c" roughness={0.94} /></mesh>
      <Box position={[2.2, 0.55, -2.35]} size={[2.2, 0.12, 1.15]} color="#927d62" roughness={0.68} />
      <Box position={[2.2, 0.25, -2.35]} size={[1.2, 0.5, 0.68]} color="#b5a184" />
      {[-0.5, 0.5].map((x) => (
        <group key={x} position={[x, 0, 0.9]}>
          <Box position={[0, 0.56, 0]} size={[0.76, 0.14, 0.76]} color="#9d896f" />
          <Box position={[0, 1.05, -0.3]} size={[0.76, 0.92, 0.12]} color="#9d896f" />
          {[-0.25, 0.25].map((leg) => <Box key={leg} position={[leg, 0.28, leg]} size={[0.08, 0.56, 0.08]} color="#756650" />)}
        </group>
      ))}
      <Box position={[3.9, 0.34, -4]} size={[1.2, 0.58, 0.65]} color="#9c8b73" />
      <mesh position={[3.9, 0.88, -4]} castShadow><icosahedronGeometry args={[0.54, 1]} /><meshStandardMaterial color="#6e8068" roughness={1} /></mesh>
    </group>
  )
}

const ROOM_COMPONENTS = {
  living: LivingRoom,
  bedroom: Bedroom,
  kitchen: Kitchen,
  bathroom: Bathroom,
  dining: DiningRoom,
  balcony: Balcony,
}

function Camera({ controls, room }) {
  useEffect(() => {
    const targetZ = room === 'balcony' ? -1.1 : -0.15
    controls.current?.setLookAt(0, 1.62, 1.65, 0, 1.62, targetZ, true)
  }, [controls, room])
  return null
}

export default function RoomTourScene({ room }) {
  const controls = useRef(null)
  const roomInfo = ROOM_TOURS.find((item) => item.id === room) || ROOM_TOURS[0]
  const Room = ROOM_COMPONENTS[roomInfo.id] || LivingRoom
  const isBalcony = roomInfo.id === 'balcony'

  return (
    <Canvas
      shadows="percentage"
      dpr={[1, 1.5]}
      camera={{ position: [0, 1.62, 1.65], fov: 76, near: 0.1, far: 40 }}
      gl={{ antialias: true, powerPreference: 'low-power' }}
      fallback={<div className="room-scene-loading" role="status">This device could not start the room tour. Please try another browser or device.</div>}
      aria-label={`Interactive 360 degree ${roomInfo.title} tour`}
    >
      <Suspense fallback={null}>
        <color attach="background" args={[isBalcony ? '#b9ced0' : '#ded8cc']} />
        <ambientLight intensity={isBalcony ? 1.1 : 0.9} />
        <directionalLight position={[1, 4, 2]} intensity={isBalcony ? 2 : 1.6} castShadow shadow-mapSize={[512, 512]} />
        <RoomShell room={roomInfo.id} />
        <Room />
        <mesh position={[0, 3.98, 0]}>
          <sphereGeometry args={[0.12, 12, 12]} />
          <meshStandardMaterial color="#f0ddae" emissive="#edc77b" emissiveIntensity={0.45} />
        </mesh>
        <Environment preset={isBalcony ? 'park' : 'apartment'} />
        <Camera controls={controls} room={roomInfo.id} />
        <CameraControls ref={controls} makeDefault minDistance={0.65} maxDistance={2.2} minPolarAngle={0.4} maxPolarAngle={2.7} dollySpeed={0.35} />
      </Suspense>
    </Canvas>
  )
}
