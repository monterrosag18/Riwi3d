"use client";

import { PerspectiveCamera, Text, useKeyboardControls } from "@react-three/drei";
import { useFrame, useThree } from "@react-three/fiber";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { tourStops } from "@/lib/tour";
import { useExplorerStore } from "@/lib/useExplorerStore";
import {
  Avatar,
  CeilingLights,
  ComputerLab,
  ConcreteColumns,
  CoworkingLounge,
  Floor,
  MediaWall,
  Plants,
  ReceptionDesk,
  RiwiLogoWall,
  TrainingStudio,
  Turnstiles
} from "./WorldParts";

const avatarStart = new THREE.Vector3(0, 0, 0.85);

export function Scene() {
  const avatarRef = useRef();
  const cameraTarget = useRef(new THREE.Vector3());
  const [, getKeys] = useKeyboardControls();
  const { camera, size } = useThree();
  const activeStopId = useExplorerStore((state) => state.activeStopId);
  const setActiveStop = useExplorerStore((state) => state.setActiveStop);
  const cameraMode = useExplorerStore((state) => state.cameraMode);
  const cameraYaw = useExplorerStore((state) => state.cameraYaw);
  const cameraDistance = useExplorerStore((state) => state.cameraDistance);
  const rotateCamera = useExplorerStore((state) => state.rotateCamera);
  const stopVectors = useMemo(
    () => tourStops.map((stop) => ({ ...stop, vector: new THREE.Vector3(...stop.position) })),
    []
  );

  useFrame((_, delta) => {
    const avatar = avatarRef.current;
    if (!avatar) return;

    const keys = getKeys();
    const direction = new THREE.Vector3(
      Number(keys.right) - Number(keys.left),
      0,
      Number(keys.backward) - Number(keys.forward)
    );
    const isWalking = direction.lengthSq() > 0;
    avatar.userData.walking = isWalking;

    if (keys.cameraLeft) rotateCamera(-delta * 1.9);
    if (keys.cameraRight) rotateCamera(delta * 1.9);

    if (isWalking) {
      direction.normalize();
      direction.applyAxisAngle(new THREE.Vector3(0, 1, 0), cameraYaw);
      avatar.position.addScaledVector(direction, delta * 3.2);
      avatar.rotation.y = Math.atan2(direction.x, direction.z);
    }

    avatar.position.x = THREE.MathUtils.clamp(avatar.position.x, -6.2, 6.2);
    avatar.position.z = THREE.MathUtils.clamp(avatar.position.z, -4.8, 11.4);

    const nearest = stopVectors.reduce(
      (match, stop) => {
        const distance = avatar.position.distanceTo(stop.vector);
        return distance < match.distance ? { id: stop.id, distance } : match;
      },
      { id: activeStopId, distance: Infinity }
    );

    if (nearest.distance < 1.35 && nearest.id !== activeStopId) {
      setActiveStop(nearest.id);
    }

    if (cameraMode === "overview") {
      camera.position.lerp(new THREE.Vector3(0, 11.2, 13.2), 0.055);
      cameraTarget.current.lerp(new THREE.Vector3(0, 0.45, 3.7), 0.07);
    } else {
      const portraitBoost = size.height > size.width ? 1.7 : 0;
      const distance = cameraDistance + portraitBoost;
      const followOffset = new THREE.Vector3(
        Math.sin(cameraYaw) * distance,
        2.35 + distance * 0.2,
        Math.cos(cameraYaw) * distance
      );
      const followPosition = avatar.position.clone().add(followOffset);
      const receptionFraming = avatar.position.z < 2.6 && Math.cos(cameraYaw) > 0.15;
      if (receptionFraming) {
        followPosition.x = THREE.MathUtils.lerp(followPosition.x, 0, 0.85);
        followPosition.z = Math.min(followPosition.z, 3.15);
        followPosition.y = 2.65;
      }
      camera.position.lerp(followPosition, 0.08);
      const targetPoint = receptionFraming
        ? new THREE.Vector3(0, 1.18, -3.2)
        : avatar.position.clone().add(new THREE.Vector3(0, 0.82, 0));
      cameraTarget.current.lerp(targetPoint, 0.1);
    }
    camera.lookAt(cameraTarget.current);
  });

  return (
    <>
      <color attach="background" args={["#111618"]} />
      <fog attach="fog" args={["#111618", 10, 25]} />
      <PerspectiveCamera makeDefault position={[0, 4.5, 8]} fov={48} />
      <ambientLight intensity={0.55} />
      <directionalLight position={[4, 8, 3]} intensity={1.2} />
      <pointLight position={[-2.5, 2.8, -3]} color="#c9a5ff" intensity={1.2} />
      <pointLight position={[3.2, 2.7, -2.4]} color="#66e6bb" intensity={0.9} />

      <group>
        <Floor />
        <ReceptionDesk />
        <RiwiLogoWall />
        <Turnstiles />
        <ComputerLab />
        <TrainingStudio />
        <CoworkingLounge />
        <MediaWall />
        <Plants />
        <ConcreteColumns />
        <CeilingLights />
        <Hotspots />
        <Avatar ref={avatarRef} position={avatarStart.toArray()} />
      </group>
    </>
  );
}

function Hotspots() {
  return (
    <>
      {tourStops.map((stop, index) => (
        <group key={stop.id} position={stop.position}>
          <mesh>
            <sphereGeometry args={[0.16, 32, 32]} />
            <meshStandardMaterial color={index % 2 ? "#70f2c4" : "#bca2ff"} emissive={index % 2 ? "#36dca0" : "#8b5cf6"} emissiveIntensity={1.4} />
          </mesh>
          <mesh rotation-x={-Math.PI / 2} position={[0, -1.18, 0]}>
            <ringGeometry args={[0.34, 0.42, 36]} />
            <meshBasicMaterial color={index % 2 ? "#70f2c4" : "#bca2ff"} transparent opacity={0.7} side={THREE.DoubleSide} />
          </mesh>
          <Text
            position={[0, 0.35, 0]}
            fontSize={0.16}
            color="#f6f3ec"
            anchorX="center"
            anchorY="middle"
            maxWidth={1.5}
          >
            {stop.zone}
          </Text>
        </group>
      ))}
    </>
  );
}
