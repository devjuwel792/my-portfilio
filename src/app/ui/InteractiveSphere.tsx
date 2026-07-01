"use client";
import React, { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function SphereScene() {
  const groupRef = useRef<THREE.Group>(null);

  // Build particle positions once
  const particleGeo = useMemo(() => {
    const count = 150;
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 2.4 + Math.random() * 2.0;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      positions[i * 3 + 2] = r * Math.cos(phi);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    return geo;
  }, []);

  const particleMat = useMemo(
    () =>
      new THREE.PointsMaterial({
        color: "#c4b5fd",
        size: 0.04,
        sizeAttenuation: true,
        transparent: true,
        opacity: 0.85,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
      }),
    []
  );

  // Ring geometries & materials
  const rings = useMemo(() => {
    const defs = [
      { rx: -20, ry: 30, radius: 1.9, tube: 0.018, color: "#c084fc", emissive: "#7c3aed" },
      { rx: 15, ry: -45, radius: 2.2, tube: 0.015, color: "#818cf8", emissive: "#4f46e5" },
      { rx: 60, ry: 15, radius: 1.7, tube: 0.015, color: "#a78bfa", emissive: "#6d28d9" },
      { rx: -55, ry: -15, radius: 2.0, tube: 0.012, color: "#f472b6", emissive: "#be185d" },
    ];
    return defs.map((d) => ({
      ...d,
      geo: new THREE.TorusGeometry(d.radius, d.tube, 16, 120),
      mat: new THREE.MeshStandardMaterial({ color: d.color, emissive: d.emissive, roughness: 0.2 }),
    }));
  }, []);

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.getElapsedTime();

    // Slow float
    groupRef.current.position.y = Math.sin(t * 0.6) * 0.15;

    // Mouse parallax
    const targetX = -state.pointer.y * 0.35;
    const targetY = state.pointer.x * 0.35;
    groupRef.current.rotation.x += (targetX - groupRef.current.rotation.x) * 0.04;
    groupRef.current.rotation.y += (targetY - groupRef.current.rotation.y) * 0.04;

    // Individual ring rotations
    const children = groupRef.current.children;
    if (children.length > 3) {
      children[2].rotation.z = t * 0.18;
      children[3].rotation.z = -t * 0.13;
      children[4].rotation.y = t * 0.22;
      children[5].rotation.x = -t * 0.11;
    }
  });

  const d2r = THREE.MathUtils.degToRad;

  return (
    <group ref={groupRef}>
      {/* Core sphere */}
      <mesh>
        <sphereGeometry args={[1.2, 64, 64]} />
        <meshStandardMaterial
          color="#9333ea"
          emissive="#1e1b4b"
          roughness={0.12}
          metalness={0.95}
        />
      </mesh>

      {/* Translucent outer shell */}
      <mesh scale={[1.26, 1.26, 1.26]}>
        <sphereGeometry args={[1.2, 32, 32]} />
        <meshPhysicalMaterial
          color="#e879f9"
          emissive="#4c1d95"
          transparent
          opacity={0.22}
          roughness={0.05}
          metalness={0.1}
          transmission={0.65}
          thickness={0.4}
        />
      </mesh>

      {/* Orbit rings */}
      {rings.map((ring, i) => (
        <mesh
          key={i}
          geometry={ring.geo}
          material={ring.mat}
          rotation={[d2r(ring.rx), d2r(ring.ry), 0]}
        />
      ))}

      {/* Particle cloud */}
      <primitive object={new THREE.Points(particleGeo, particleMat)} />
    </group>
  );
}

export default function InteractiveSphere() {
  return (
    <div className="w-full h-[420px] md:h-[560px] relative select-none">
      {/* Ambient glow under canvas */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[360px] h-[360px] bg-purple-600/20 rounded-full blur-[110px] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[240px] h-[240px] bg-fuchsia-600/12 rounded-full blur-[80px] pointer-events-none" />

      <Canvas
        camera={{ position: [0, 0, 5.8], fov: 42 }}
        gl={{ antialias: true, alpha: true }}
        dpr={[1, 1.5]}
      >
        <ambientLight intensity={0.5} />
        <pointLight position={[5, 5, 5]} intensity={2.0} color="#c084fc" />
        <pointLight position={[-5, -4, 3]} intensity={1.0} color="#6366f1" />
        <pointLight position={[0, 0, 3.5]} intensity={1.4} color="#f472b6" />
        <directionalLight position={[0, 8, 0]} intensity={0.4} />
        <SphereScene />
      </Canvas>
    </div>
  );
}
