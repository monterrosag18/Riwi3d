"use client";

import { Box, Cylinder, Text } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { forwardRef, useImperativeHandle, useRef } from "react";
import * as THREE from "three";

const wood = "#d2a05e";
const black = "#151d1e";
const concrete = "#8f8b83";
const lilac = "#c9a5ff";
const mint = "#66e6bb";
const yellow = "#f1d66b";

export function Floor() {
  return (
    <group>
      <mesh position={[0, -0.08, 0.4]}>
        <boxGeometry args={[13.6, 0.08, 18.5]} />
        <meshStandardMaterial color="#6d7470" roughness={0.18} metalness={0.24} />
      </mesh>
      <gridHelper args={[18, 18, "#d7d1c7", "#8f948f"]} position={[0, -0.025, 3.55]} />
      {[-4.2, -1.4, 1.4, 4.2].map((x) => (
        <mesh key={x} position={[x, -0.015, -0.4]} rotation-x={-Math.PI / 2}>
          <planeGeometry args={[0.035, 9.8]} />
          <meshBasicMaterial color="#f8e4b9" transparent opacity={0.18} />
        </mesh>
      ))}
      {[-4.7, -1.4, 1.8, 4.7].map((x) => (
        <mesh key={x} position={[x, 3.72, -0.2]}>
          <boxGeometry args={[0.22, 0.28, 11]} />
          <meshStandardMaterial color="#81786d" roughness={0.82} />
        </mesh>
      ))}
      {[-4.6, -2.2, 0.2, 2.6, 5].map((x) => (
        <mesh key={`pipe-${x}`} position={[x, 3.48, -0.4]} rotation-z={Math.PI / 2}>
          <cylinderGeometry args={[0.035, 0.035, 10.5, 12]} />
          <meshStandardMaterial color={x > 1 ? "#8b2422" : "#2b3031"} roughness={0.55} />
        </mesh>
      ))}
      <mesh position={[0, 1.9, -5.1]}>
        <boxGeometry args={[13.4, 3.8, 0.18]} />
        <meshStandardMaterial color="#d9c7b5" roughness={0.65} />
      </mesh>
      <mesh position={[0, 2.35, -5.0]}>
        <boxGeometry args={[5.4, 0.08, 0.04]} />
        <meshStandardMaterial color="#171b1d" />
      </mesh>
      <mesh position={[6.7, 1.8, 0.6]}>
        <boxGeometry args={[0.18, 3.6, 18]} />
        <meshStandardMaterial color="#ece8df" roughness={0.55} />
      </mesh>
      <mesh position={[-6.7, 1.8, 0.6]}>
        <boxGeometry args={[0.18, 3.6, 18]} />
        <meshStandardMaterial color="#20282b" roughness={0.55} />
      </mesh>
      <mesh position={[0, 1.8, 12.05]}>
        <boxGeometry args={[13.4, 3.6, 0.18]} />
        <meshStandardMaterial color="#1f3552" roughness={0.7} />
      </mesh>
      <mesh position={[0, 0.01, 7.1]}>
        <boxGeometry args={[2.4, 0.018, 8.8]} />
        <meshBasicMaterial color="#e7d9b8" transparent opacity={0.16} />
      </mesh>
    </group>
  );
}

export function ReceptionDesk() {
  return (
    <group position={[0, 0, -2.95]}>
      <Box args={[8.8, 1.05, 0.72]} position={[-0.2, 0.52, 0]} radius={0.08}>
        <meshStandardMaterial color={black} roughness={0.58} />
      </Box>
      <Box args={[9.15, 0.16, 0.95]} position={[-0.2, 1.13, 0]} radius={0.06}>
        <meshStandardMaterial color={wood} roughness={0.28} metalness={0.04} />
      </Box>
      <Box args={[1.7, 1.05, 0.72]} position={[-5.05, 0.52, 0.35]} radius={0.24}>
        <meshStandardMaterial color={black} roughness={0.58} />
      </Box>
      <Box args={[1.9, 0.16, 1.38]} position={[-5.05, 1.13, 0.35]} radius={0.18}>
        <meshStandardMaterial color={wood} roughness={0.28} metalness={0.04} />
      </Box>
      {[-4, -2, 0, 2, 4].map((x) => (
        <mesh key={x} position={[x, 1.225, 0]}>
          <boxGeometry args={[0.03, 0.012, 0.9]} />
          <meshBasicMaterial color="#f5d092" transparent opacity={0.32} />
        </mesh>
      ))}
      <ReceptionPc position={[3.15, 1.31, -0.1]} />
      <Chevron position={[-2.2, 0.93, 0.39]} color={lilac} rotation-z={Math.PI} />
      <Chevron position={[0.3, 0.73, 0.39]} color={yellow} rotation-z={0} />
      <Chevron position={[2.1, 0.85, 0.39]} color={mint} rotation-z={0} />
      <Label position={[3.85, 1.1, 0.42]} text="Recepcion" color="#8974e8" />
    </group>
  );
}

export function RiwiLogoWall() {
  return (
    <group position={[0, 0, -4.75]}>
      <Box args={[5.0, 2.1, 0.18]} position={[0, 1.75, 0]} radius={0.05}>
        <meshStandardMaterial color="#d9c5b3" roughness={0.42} metalness={0.02} />
      </Box>
      <mesh position={[0, 2.1, 0.095]}>
        <boxGeometry args={[2.25, 0.62, 0.035]} />
        <meshBasicMaterial color="#a56cff" transparent opacity={0.18} />
      </mesh>
      <Text position={[-0.02, 2.09, 0.13]} fontSize={0.49} color="#6e4bd8" anchorX="center" anchorY="middle">
        &lt;/Riwi&gt;
      </Text>
      <Text position={[0, 2.1, 0.16]} fontSize={0.45} color="#f5f0ff" anchorX="center" anchorY="middle">
        &lt;/Riwi&gt;
      </Text>
      <Text position={[0, 2.1, 0.18]} fontSize={0.45} color="#ffffff" anchorX="center" anchorY="middle">
        &lt;/Riwi&gt;
      </Text>
      <mesh position={[-1.25, 2.1, 0.19]} rotation-z={Math.PI / 4}>
        <boxGeometry args={[0.08, 0.42, 0.035]} />
        <meshStandardMaterial color={lilac} emissive={lilac} emissiveIntensity={1.2} />
      </mesh>
      <mesh position={[1.25, 2.1, 0.19]} rotation-z={-Math.PI / 4}>
        <boxGeometry args={[0.08, 0.42, 0.035]} />
        <meshStandardMaterial color={mint} emissive={mint} emissiveIntensity={1.1} />
      </mesh>
      <Text position={[0, 1.68, 0.12]} fontSize={0.14} color="#261a25" anchorX="center" anchorY="middle">
        Be a coder, change your world
      </Text>
      <mesh position={[0.52, 1.68, 0.135]}>
        <boxGeometry args={[0.58, 0.17, 0.018]} />
        <meshStandardMaterial color="#7c5cff" emissive="#7c5cff" emissiveIntensity={0.35} />
      </mesh>
      <Text position={[0.52, 1.68, 0.16]} fontSize={0.105} color="#ffffff" anchorX="center" anchorY="middle">
        change
      </Text>
      <Text position={[-2.25, 1.45, 0.12]} fontSize={0.12} color="#211915" anchorX="center" anchorY="middle" maxWidth={0.9}>
        Centro de Entrenamiento
      </Text>
      <Text position={[2.25, 1.45, 0.12]} fontSize={0.12} color="#211915" anchorX="center" anchorY="middle" maxWidth={0.85}>
        Coworking Space
      </Text>
      <pointLight position={[0, 2.15, 0.55]} color="#bca2ff" intensity={2.4} distance={4.8} />
      <pointLight position={[1.35, 2.05, 0.45]} color="#70f2c4" intensity={0.9} distance={3.2} />
      <pointLight position={[-1.35, 2.05, 0.45]} color="#f1d66b" intensity={0.65} distance={3.2} />
      {[-2, -1, 0, 1, 2].map((x) => (
        <Planter key={x} position={[x * 0.86, 2.88, 0.06]} />
      ))}
      {[-2.8, -1.4, 1.4, 2.8].map((x) => (
        <HangingVine key={x} position={[x, 2.72, 0.1]} />
      ))}
    </group>
  );
}

export function Turnstiles() {
  return (
    <group position={[4.4, 0, -1.45]}>
      {[0, 0.68].map((x) => (
        <group key={x} position={[x, 0, 0]}>
      <Box args={[0.28, 1.0, 0.8]} position={[0, 0.5, 0]} radius={0.04}>
            <meshStandardMaterial color="#a9aaa4" metalness={0.55} roughness={0.22} />
          </Box>
          <mesh position={[0, 1.08, 0.2]}>
            <boxGeometry args={[0.24, 0.04, 0.34]} />
            <meshStandardMaterial color="#4f68ff" emissive="#315cff" emissiveIntensity={0.7} />
          </mesh>
        </group>
      ))}
      <mesh rotation={[0, 0, Math.PI / 2]} position={[0.34, 0.58, 0.26]}>
        <cylinderGeometry args={[0.025, 0.025, 1.0, 12]} />
        <meshStandardMaterial color="#d4d7d1" metalness={0.6} />
      </mesh>
      {[0, (Math.PI * 2) / 3, (Math.PI * 4) / 3].map((rotation) => (
        <mesh key={rotation} rotation={[Math.PI / 2, 0, rotation]} position={[0.34, 0.58, 0.26]}>
          <cylinderGeometry args={[0.025, 0.025, 0.9, 12]} />
          <meshStandardMaterial color="#d4d7d1" metalness={0.6} />
        </mesh>
      ))}
    </group>
  );
}

export function ComputerLab() {
  return (
    <group position={[0.6, 0, 3.35]}>
      <GlassWall />
      <mesh position={[0, 1.45, 1.95]}>
        <boxGeometry args={[8.0, 2.45, 0.15]} />
        <meshStandardMaterial color="#223a61" roughness={0.74} />
      </mesh>
      <mesh position={[0, 0.62, 0]}>
        <boxGeometry args={[7.7, 0.18, 1.15]} />
        <meshStandardMaterial color={wood} roughness={0.36} />
      </mesh>
      {[...Array(5)].map((_, index) => {
        const x = -3.0 + index * 1.5;
        return (
          <group key={x} position={[x, 0, 0]}>
            <DeskLeg x={-0.48} />
            <DeskLeg x={0.48} />
            <Computer />
            <Chair position={[0, 0, 1.05]} />
            <Tower position={[0.48, 0.34, -0.48]} />
          </group>
        );
      })}
      <Text position={[2.85, 2.35, 2.05]} fontSize={0.26} color="#eef2f3" anchorX="center">
        RIWI LABS
      </Text>
      <mesh position={[-3.1, 1.25, 1.86]}>
        <boxGeometry args={[1.15, 0.72, 0.035]} />
        <meshStandardMaterial color="#f4f4ef" roughness={0.42} />
      </mesh>
    </group>
  );
}

export function TrainingStudio() {
  return (
    <group position={[3.9, 0, 8.2]}>
      <mesh position={[0, 0.08, 0.25]}>
        <boxGeometry args={[4.6, 0.12, 3.8]} />
        <meshStandardMaterial color="#4c4f4c" roughness={0.36} metalness={0.08} />
      </mesh>
      <mesh position={[0, 1.34, 1.95]}>
        <boxGeometry args={[4.4, 2.4, 0.14]} />
        <meshStandardMaterial color="#20252a" roughness={0.55} />
      </mesh>
      <mesh position={[0, 1.58, 1.86]}>
        <boxGeometry args={[2.4, 1.34, 0.05]} />
        <meshStandardMaterial color="#eef1ee" roughness={0.34} />
      </mesh>
      <Text position={[0, 1.63, 1.91]} fontSize={0.16} color="#1c2430" anchorX="center" maxWidth={1.9}>
        Demo day / mentorias
      </Text>
      <Speaker position={[-1.55, 0, 1.45]} />
      <Speaker position={[1.55, 0, 1.45]} />
      {[-1.5, -0.75, 0, 0.75, 1.5].map((x) => (
        <AudienceChair key={x} position={[x, 0, -0.55]} />
      ))}
      {[-1.1, 0, 1.1].map((x) => (
        <AudienceChair key={`back-${x}`} position={[x, 0, -1.25]} />
      ))}
      <Text position={[0, 0.15, -1.95]} rotation-x={-Math.PI / 2} fontSize={0.22} color="#f8f4ea" anchorX="center">
        SALA DE CHARLA
      </Text>
      <pointLight position={[0, 2.6, 0.6]} color="#ffe7bb" intensity={0.65} distance={4.5} />
    </group>
  );
}

export function CoworkingLounge() {
  return (
    <group position={[-4.1, 0, 8.45]}>
      <mesh position={[0, 0.36, 0]}>
        <boxGeometry args={[3.2, 0.18, 1.28]} />
        <meshStandardMaterial color={wood} roughness={0.32} />
      </mesh>
      {[-1.2, -0.4, 0.4, 1.2].map((x) => (
        <group key={x} position={[x, 0, 0]}>
          <DeskLeg x={-0.22} />
          <DeskLeg x={0.22} />
          <Laptop position={[0, 0.55, -0.05]} />
          <Chair position={[0, 0, 0.85]} />
        </group>
      ))}
      <mesh position={[0, 0.38, -1.15]}>
        <boxGeometry args={[3.8, 0.4, 0.45]} />
        <meshStandardMaterial color="#c59a5c" roughness={0.44} />
      </mesh>
      <Plant position={[-2.35, 0, -1.35]} scale={0.92} />
      <Plant position={[2.35, 0, -1.2]} scale={0.82} />
      <Text position={[0, 0.15, 1.85]} rotation-x={-Math.PI / 2} fontSize={0.22} color="#f8f4ea" anchorX="center">
        COWORKING
      </Text>
      <pointLight position={[0, 2.3, 0]} color="#70f2c4" intensity={0.55} distance={4} />
    </group>
  );
}

export function MediaWall() {
  return (
    <group position={[-5.9, 0, 0.4]} rotation-y={Math.PI / 2}>
      <mesh position={[0, 1.75, 0]}>
        <boxGeometry args={[2.05, 1.22, 0.08]} />
        <meshStandardMaterial color="#080b0d" roughness={0.22} metalness={0.25} />
      </mesh>
      <mesh position={[0, 1.75, 0.047]}>
        <boxGeometry args={[1.82, 1.0, 0.014]} />
        <meshStandardMaterial color="#101f2c" emissive="#3d1f74" emissiveIntensity={0.28} roughness={0.2} />
      </mesh>
      <Text position={[0, 1.94, 0.06]} fontSize={0.18} color="#f8f4ea" anchorX="center">
        Riwi Medellin
      </Text>
      <Text position={[0, 1.7, 0.06]} fontSize={0.105} color="#70f2c4" anchorX="center" maxWidth={1.35}>
        Be a coder, change your world
      </Text>
      <mesh position={[0, 1.08, -0.02]}>
        <boxGeometry args={[0.55, 0.08, 0.08]} />
        <meshStandardMaterial color="#1a1e21" />
      </mesh>
      <mesh position={[0, 0.93, -0.02]}>
        <boxGeometry args={[0.95, 0.08, 0.36]} />
        <meshStandardMaterial color="#121619" />
      </mesh>
      <pointLight position={[0, 1.7, 0.6]} color="#bda4ff" intensity={0.9} distance={3.2} />
    </group>
  );
}

export function Plants() {
  return (
    <group>
      {[
        [-5.25, 0, -3.55],
        [-4.35, 0, -4.25],
        [3.3, 0, -4.2],
        [5.65, 0, -2.7],
        [-5.5, 0, 2.8]
      ].map((position, index) => (
        <Plant key={index} position={position} scale={index === 4 ? 1.2 : 1} />
      ))}
    </group>
  );
}

export function ConcreteColumns() {
  return (
    <group>
      {[
        [-4.85, 1.9, -1.1],
        [4.85, 1.9, -2.45],
        [-5.75, 1.9, 1.65]
      ].map((position, index) => (
        <Cylinder key={index} args={[0.28, 0.32, 3.85, 36]} position={position}>
          <meshStandardMaterial color={concrete} roughness={0.88} />
        </Cylinder>
      ))}
    </group>
  );
}

export function CeilingLights() {
  return (
    <group>
      {[-4.2, -2.3, -0.4, 1.5, 3.4].map((x, index) => (
        <group key={x} position={[x, 3.56, -3.0 + (index % 2) * 0.55]}>
          <mesh>
            <boxGeometry args={[0.07, 0.07, 1.45]} />
            <meshStandardMaterial color="#fff1cf" emissive="#ffe5a6" emissiveIntensity={1.9} />
          </mesh>
          <pointLight color="#ffe6b8" intensity={0.72} distance={4} />
        </group>
      ))}
      {[-3.2, 0.2, 3.55].map((x) => (
        <group key={x} position={[x, 3.42, 2.65]} rotation={[0, Math.PI / 2, 0]}>
          <mesh>
            <boxGeometry args={[0.06, 0.06, 2.6]} />
            <meshStandardMaterial color="#e8ffff" emissive="#d6ffff" emissiveIntensity={1.45} />
          </mesh>
          <pointLight color="#dbffff" intensity={0.5} distance={4} />
        </group>
      ))}
    </group>
  );
}

export const Avatar = forwardRef(function Avatar(props, ref) {
  const groupRef = useRef();
  const leftArmRef = useRef();
  const rightArmRef = useRef();
  const leftLegRef = useRef();
  const rightLegRef = useRef();
  const headRef = useRef();

  useImperativeHandle(ref, () => groupRef.current);

  useFrame(({ clock }) => {
    const walking = groupRef.current?.userData.walking;
    const swing = Math.sin(clock.elapsedTime * 9.5) * (walking ? 1 : 0);
    const bounce = Math.abs(Math.sin(clock.elapsedTime * 9.5)) * (walking ? 0.035 : 0);
    if (groupRef.current) groupRef.current.position.y = bounce;
    if (leftArmRef.current) leftArmRef.current.rotation.x = swing * 0.55;
    if (rightArmRef.current) rightArmRef.current.rotation.x = -swing * 0.55;
    if (leftLegRef.current) leftLegRef.current.rotation.x = -swing * 0.55;
    if (rightLegRef.current) rightLegRef.current.rotation.x = swing * 0.55;
    if (headRef.current) headRef.current.rotation.y = Math.sin(clock.elapsedTime * 1.6) * 0.04;
  });

  return (
    <group ref={groupRef} {...props}>
      <mesh position={[0, 0.48, 0]}>
        <capsuleGeometry args={[0.2, 0.55, 10, 22]} />
        <meshStandardMaterial color="#33238f" roughness={0.48} />
      </mesh>
      <group ref={headRef}>
        <mesh position={[0, 0.92, 0.02]}>
          <sphereGeometry args={[0.19, 32, 32]} />
          <meshStandardMaterial color="#c69b7a" roughness={0.42} />
        </mesh>
        <mesh position={[0, 1.04, 0.01]}>
          <sphereGeometry args={[0.205, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2.1]} />
          <meshStandardMaterial color="#211915" roughness={0.7} />
        </mesh>
        <mesh position={[-0.14, 0.95, 0.17]}>
          <sphereGeometry args={[0.018, 12, 12]} />
          <meshStandardMaterial color="#15110f" />
        </mesh>
        <mesh position={[0.14, 0.95, 0.17]}>
          <sphereGeometry args={[0.018, 12, 12]} />
          <meshStandardMaterial color="#15110f" />
        </mesh>
        <mesh position={[0, 0.88, 0.185]}>
          <boxGeometry args={[0.12, 0.018, 0.012]} />
          <meshStandardMaterial color="#6a3d32" roughness={0.58} />
        </mesh>
      </group>
      <mesh ref={leftArmRef} position={[-0.25, 0.48, 0]} rotation-z={0.18}>
        <capsuleGeometry args={[0.045, 0.46, 8, 12]} />
        <meshStandardMaterial color="#c69b7a" roughness={0.48} />
      </mesh>
      <mesh ref={rightArmRef} position={[0.25, 0.48, 0]} rotation-z={-0.18}>
        <capsuleGeometry args={[0.045, 0.46, 8, 12]} />
        <meshStandardMaterial color="#c69b7a" roughness={0.48} />
      </mesh>
      <mesh ref={leftLegRef} position={[-0.11, 0.08, 0]} rotation-x={0.08}>
        <capsuleGeometry args={[0.055, 0.48, 8, 12]} />
        <meshStandardMaterial color="#15171b" />
      </mesh>
      <mesh ref={rightLegRef} position={[0.11, 0.08, 0]} rotation-x={0.08}>
        <capsuleGeometry args={[0.055, 0.48, 8, 12]} />
        <meshStandardMaterial color="#15171b" />
      </mesh>
      <mesh position={[0, 0.14, 0.06]}>
        <boxGeometry args={[0.58, 0.04, 0.4]} />
        <meshStandardMaterial color="#111618" roughness={0.72} />
      </mesh>
    </group>
  );
});

function Chevron({ color, ...props }) {
  return (
    <group {...props}>
      <mesh position={[-0.16, 0, 0]}>
        <boxGeometry args={[0.62, 0.15, 0.04]} />
        <meshStandardMaterial color={color} />
      </mesh>
      <mesh position={[0.16, 0, 0]} rotation-z={Math.PI / 2}>
        <boxGeometry args={[0.62, 0.15, 0.04]} />
        <meshStandardMaterial color={color} />
      </mesh>
    </group>
  );
}

function Label({ text, color, ...props }) {
  return (
    <group {...props}>
      <Box args={[0.94, 0.22, 0.035]} radius={0.09}>
        <meshStandardMaterial color={color} />
      </Box>
      <Text position={[0, 0, 0.04]} fontSize={0.09} color="#ffffff" anchorX="center" anchorY="middle">
        {text}
      </Text>
    </group>
  );
}

function Planter(props) {
  return (
    <group {...props}>
      <mesh>
        <boxGeometry args={[0.55, 0.22, 0.28]} />
        <meshStandardMaterial color="#202425" />
      </mesh>
      {[...Array(8)].map((_, i) => (
        <mesh
          key={i}
          position={[-0.22 + i * 0.065, 0.04 - ((i * 29) % 9) / 100, 0.02]}
          rotation={[0.75 + (i % 3) * 0.18, i * 0.2, i * 0.7]}
          scale={[0.5 + (i % 2) * 0.22, 1, 1]}
        >
          <sphereGeometry args={[0.085, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <meshStandardMaterial color={i % 2 ? "#4d8d4e" : "#7bbf54"} roughness={0.85} side={THREE.DoubleSide} />
        </mesh>
      ))}
    </group>
  );
}

function HangingVine(props) {
  return (
    <group {...props}>
      <mesh position={[0, -0.34, 0]}>
        <cylinderGeometry args={[0.012, 0.012, 0.78, 8]} />
        <meshStandardMaterial color="#315c2c" roughness={0.9} />
      </mesh>
      {[...Array(7)].map((_, i) => (
        <mesh key={i} position={[i % 2 ? 0.045 : -0.045, -0.08 - i * 0.1, 0.012]} rotation={[0.8, i * 0.6, i % 2 ? -0.55 : 0.55]}>
          <sphereGeometry args={[0.055, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2]} />
          <meshStandardMaterial color={i % 2 ? "#6aa44d" : "#477b39"} roughness={0.86} side={THREE.DoubleSide} />
        </mesh>
      ))}
    </group>
  );
}

function Plant(props) {
  return (
    <group {...props}>
      <mesh position={[0, 0.28, 0]}>
        <cylinderGeometry args={[0.25, 0.2, 0.55, 18]} />
        <meshStandardMaterial color="#f4f0e8" roughness={0.55} />
      </mesh>
      {[...Array(22)].map((_, index) => {
        const angle = (index / 22) * Math.PI * 2;
        const radius = 0.18 + (index % 5) * 0.045;
        return (
          <mesh
            key={index}
            position={[Math.cos(angle) * radius, 0.72 + (index % 6) * 0.095, Math.sin(angle) * radius]}
            rotation={[0.7 + (index % 4) * 0.12, angle, index % 2 ? 0.25 : -0.25]}
            scale={[0.58 + (index % 3) * 0.16, 1, 1]}
          >
            <sphereGeometry args={[0.09, 18, 9, 0, Math.PI * 2, 0, Math.PI / 2]} />
            <meshStandardMaterial color={index % 2 ? "#507a39" : "#78a94c"} roughness={0.78} side={THREE.DoubleSide} />
          </mesh>
        );
      })}
    </group>
  );
}

function GlassWall() {
  return (
    <group position={[0, 1.55, 1.18]}>
      {[-3.2, -1.6, 0, 1.6, 3.2].map((x) => (
        <mesh key={x} position={[x, 0, 0]}>
          <boxGeometry args={[0.035, 2.2, 0.08]} />
          <meshStandardMaterial color="#20272a" roughness={0.35} metalness={0.25} />
        </mesh>
      ))}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[7.8, 2.05, 0.035]} />
        <meshStandardMaterial color="#bfe5eb" transparent opacity={0.18} roughness={0.08} metalness={0.08} />
      </mesh>
      <mesh position={[0, 0.2, 0.026]}>
        <boxGeometry args={[7.8, 0.12, 0.018]} />
        <meshStandardMaterial color="#f2f4ef" transparent opacity={0.5} />
      </mesh>
      {[-2.6, -1.3, 0, 1.3, 2.6].map((x) => (
        <Text key={x} position={[x, 0.23, 0.045]} fontSize={0.16} color="#f2f4ef" anchorX="center">
          &lt;Riwi&gt;
        </Text>
      ))}
    </group>
  );
}

function ReceptionPc(props) {
  return (
    <group {...props} rotation-y={Math.PI}>
      <mesh position={[0, 0.22, 0]}>
        <boxGeometry args={[0.72, 0.42, 0.06]} />
        <meshStandardMaterial color="#0d1113" roughness={0.28} />
      </mesh>
      <mesh position={[0, 0.22, -0.036]}>
        <boxGeometry args={[0.62, 0.31, 0.012]} />
        <meshStandardMaterial color="#172333" emissive="#14243c" emissiveIntensity={0.35} />
      </mesh>
      <mesh position={[0, -0.08, 0]}>
        <boxGeometry args={[0.08, 0.2, 0.05]} />
        <meshStandardMaterial color="#111618" />
      </mesh>
      <mesh position={[0, -0.2, 0.1]}>
        <boxGeometry args={[0.52, 0.03, 0.18]} />
        <meshStandardMaterial color="#111618" />
      </mesh>
    </group>
  );
}

function Speaker(props) {
  return (
    <group {...props}>
      <mesh position={[0, 0.72, 0]}>
        <capsuleGeometry args={[0.16, 0.72, 8, 14]} />
        <meshStandardMaterial color="#202020" roughness={0.55} />
      </mesh>
      <mesh position={[0, 1.2, 0.06]}>
        <sphereGeometry args={[0.17, 20, 20]} />
        <meshStandardMaterial color="#b58b70" roughness={0.45} />
      </mesh>
      <mesh position={[0, 1.32, 0.05]}>
        <sphereGeometry args={[0.18, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2]} />
        <meshStandardMaterial color="#17110f" roughness={0.76} />
      </mesh>
      <mesh position={[0.18, 0.78, 0]} rotation-z={-0.35}>
        <capsuleGeometry args={[0.035, 0.42, 8, 10]} />
        <meshStandardMaterial color="#b58b70" roughness={0.48} />
      </mesh>
      <mesh position={[-0.18, 0.78, 0]} rotation-z={0.35}>
        <capsuleGeometry args={[0.035, 0.42, 8, 10]} />
        <meshStandardMaterial color="#b58b70" roughness={0.48} />
      </mesh>
    </group>
  );
}

function AudienceChair({ position }) {
  return (
    <group position={position} rotation-y={Math.PI}>
      <mesh position={[0, 0.3, 0]}>
        <boxGeometry args={[0.48, 0.11, 0.42]} />
        <meshStandardMaterial color="#111111" roughness={0.62} />
      </mesh>
      <mesh position={[0, 0.72, 0.18]}>
        <boxGeometry args={[0.5, 0.56, 0.07]} />
        <meshStandardMaterial color="#dedbd2" roughness={0.55} />
      </mesh>
      <mesh position={[0, 0.48, 0.2]}>
        <boxGeometry args={[0.38, 0.28, 0.08]} />
        <meshStandardMaterial color="#111111" roughness={0.62} />
      </mesh>
    </group>
  );
}

function Laptop(props) {
  return (
    <group {...props}>
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[0.55, 0.035, 0.34]} />
        <meshStandardMaterial color="#171a1d" roughness={0.35} />
      </mesh>
      <mesh position={[0, 0.19, -0.16]} rotation-x={-0.34}>
        <boxGeometry args={[0.55, 0.34, 0.035]} />
        <meshStandardMaterial color="#111418" roughness={0.28} />
      </mesh>
      <mesh position={[0, 0.19, -0.181]} rotation-x={-0.34}>
        <boxGeometry args={[0.48, 0.26, 0.01]} />
        <meshStandardMaterial color="#172333" emissive="#234d6d" emissiveIntensity={0.18} />
      </mesh>
    </group>
  );
}

function DeskLeg({ x }) {
  return (
    <mesh position={[x, 0.28, 0.34]}>
      <boxGeometry args={[0.08, 0.56, 0.08]} />
      <meshStandardMaterial color="#9a9284" metalness={0.2} roughness={0.36} />
    </mesh>
  );
}

function Computer() {
  return (
    <group position={[0, 0.78, -0.05]}>
      <mesh>
        <boxGeometry args={[0.72, 0.46, 0.055]} />
        <meshStandardMaterial color="#101314" roughness={0.42} />
      </mesh>
      <mesh position={[0, 0, -0.031]}>
        <boxGeometry args={[0.66, 0.38, 0.01]} />
        <meshStandardMaterial color="#182b3f" emissive="#16283c" emissiveIntensity={0.2} />
      </mesh>
      <Text position={[0, 0.02, -0.039]} fontSize={0.045} color="#8ed8ff" anchorX="center" anchorY="middle">
        VS Code
      </Text>
      <mesh position={[0, -0.33, 0]}>
        <boxGeometry args={[0.08, 0.22, 0.06]} />
        <meshStandardMaterial color="#181a1c" />
      </mesh>
      <mesh position={[0, -0.46, 0.05]}>
        <boxGeometry args={[0.42, 0.035, 0.22]} />
        <meshStandardMaterial color="#17191a" />
      </mesh>
      <mesh position={[0.05, -0.54, 0.34]}>
        <boxGeometry args={[0.65, 0.035, 0.22]} />
        <meshStandardMaterial color="#151515" />
      </mesh>
    </group>
  );
}

function Tower(props) {
  return (
    <group {...props}>
      <mesh>
        <boxGeometry args={[0.28, 0.62, 0.38]} />
        <meshStandardMaterial color="#121516" roughness={0.46} />
      </mesh>
      <mesh position={[0, 0.08, 0.195]}>
        <boxGeometry args={[0.18, 0.46, 0.012]} />
        <meshStandardMaterial color="#202a2d" emissive="#65ff8d" emissiveIntensity={0.18} />
      </mesh>
      <mesh position={[0.065, -0.19, 0.205]}>
        <sphereGeometry args={[0.025, 16, 16]} />
        <meshStandardMaterial color="#8fff57" emissive="#5dff2e" emissiveIntensity={0.9} />
      </mesh>
    </group>
  );
}

function Chair({ position }) {
  return (
    <group position={position}>
      <mesh position={[0, 0.34, 0]}>
        <boxGeometry args={[0.54, 0.12, 0.5]} />
        <meshStandardMaterial color="#171717" roughness={0.6} />
      </mesh>
      <mesh position={[0, 0.84, 0.23]}>
        <boxGeometry args={[0.58, 0.72, 0.08]} />
        <meshStandardMaterial color="#d9ddd6" roughness={0.58} />
      </mesh>
      {[...Array(4)].map((_, row) =>
        [...Array(5)].map((__, col) => (
          <mesh key={`${row}-${col}`} position={[-0.22 + col * 0.11, 0.68 + row * 0.11, 0.276]}>
            <boxGeometry args={[0.045, 0.018, 0.012]} />
            <meshStandardMaterial color="#262b2e" roughness={0.5} />
          </mesh>
        ))
      )}
      <mesh position={[0, 0.55, 0.235]}>
        <boxGeometry args={[0.44, 0.42, 0.09]} />
        <meshStandardMaterial color="#101010" roughness={0.62} />
      </mesh>
      {[[-0.22, -0.18], [0.22, -0.18], [-0.22, 0.18], [0.22, 0.18]].map(([x, z]) => (
        <mesh key={`${x}-${z}`} position={[x, 0.16, z]}>
          <cylinderGeometry args={[0.025, 0.025, 0.32, 10]} />
          <meshStandardMaterial color="#171717" />
        </mesh>
      ))}
    </group>
  );
}
