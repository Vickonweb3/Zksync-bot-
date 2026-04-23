'use client';

import { Canvas, useFrame } from '@react-three/fiber';
import { Float, RoundedBox, Text, Environment } from '@react-three/drei';
import { Suspense, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';

type Mode = 'login' | 'dashboard';

function LoginPanel({ onEnter }: { onEnter: () => void }) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame(({ mouse }) => {
    if (!ref.current) return;
    ref.current.rotation.x = THREE.MathUtils.lerp(ref.current.rotation.x, mouse.y * 0.15, 0.08);
    ref.current.rotation.y = THREE.MathUtils.lerp(ref.current.rotation.y, mouse.x * 0.2, 0.08);
  });

  return (
    <Float speed={1.2} rotationIntensity={0.3} floatIntensity={0.8}>
      <RoundedBox ref={ref} args={[3.5, 2.2, 0.14]} radius={0.08} smoothness={4} onClick={onEnter}>
        <meshPhysicalMaterial
          color="#9b6dff"
          transparent
          opacity={0.28}
          roughness={0.2}
          transmission={0.7}
          thickness={0.4}
          clearcoat={1}
        />
      </RoundedBox>
      <Text position={[0, 0, 0.12]} fontSize={0.16} color="#d7f4ff" anchorX="center" anchorY="middle">
        ENTER EXPERIENCE
      </Text>
    </Float>
  );
}

function WorkPanels() {
  const data = useMemo(
    () => [
      { title: '🎬 Video Editing', color: '#4dd7ff', pos: [-2.2, 0.8, 0] as [number, number, number] },
      { title: '🤖 Bot Development', color: '#9b6dff', pos: [0, 0.2, 0] as [number, number, number] },
      { title: '🎙️ Voiceover', color: '#ff65d4', pos: [2.2, 0.8, 0] as [number, number, number] },
      { title: '🎨 Animation', color: '#57f9c2', pos: [0, -1.3, -0.3] as [number, number, number] }
    ],
    []
  );

  return (
    <>
      {data.map((card) => (
        <Float key={card.title} speed={1.2} rotationIntensity={0.2} floatIntensity={1}>
          <group position={card.pos}>
            <RoundedBox args={[2.2, 1, 0.1]} radius={0.08} smoothness={4}>
              <meshStandardMaterial color={card.color} transparent opacity={0.35} emissive={card.color} emissiveIntensity={0.3} />
            </RoundedBox>
            <Text position={[0, 0, 0.1]} fontSize={0.12} color="#f8fdff" anchorX="center" anchorY="middle">
              {card.title}
            </Text>
          </group>
        </Float>
      ))}
    </>
  );
}

function Scene({ mode, onEnter }: { mode: Mode; onEnter: () => void }) {
  const group = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!group.current) return;
    const targetZ = mode === 'login' ? 0 : -1.4;
    group.current.position.z = THREE.MathUtils.lerp(group.current.position.z, targetZ, 0.04);
    state.camera.position.z = THREE.MathUtils.lerp(state.camera.position.z, mode === 'login' ? 5 : 3.2, 0.04);
  });

  return (
    <group ref={group}>
      <ambientLight intensity={0.65} />
      <pointLight position={[2, 3, 2]} intensity={1.2} color="#4dd7ff" />
      <pointLight position={[-2, -2, 3]} intensity={0.8} color="#9b6dff" />
      {mode === 'login' ? <LoginPanel onEnter={onEnter} /> : <WorkPanels />}
      <Environment preset="night" />
    </group>
  );
}

export default function Experience3D({ mode, onEnter }: { mode: Mode; onEnter: () => void }) {
  return (
    <Canvas dpr={[1, 1.5]} shadows={false} camera={{ fov: 45, position: [0, 0, 5] }}>
      <Suspense fallback={null}>
        <Scene mode={mode} onEnter={onEnter} />
      </Suspense>
    </Canvas>
  );
}
