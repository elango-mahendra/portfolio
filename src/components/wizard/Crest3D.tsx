import { Canvas, useFrame } from "@react-three/fiber";
import { useRef, useMemo } from "react";
import * as THREE from "three";

const CrestMesh = ({ animate }: { animate: boolean }) => {
  const group = useRef<THREE.Group>(null);
  const sparks = useRef<THREE.Points>(null);
  const zPos = useRef(-20);
  const arrived = useRef(false);

  const sparkGeo = useMemo(() => {
    const g = new THREE.BufferGeometry();
    const count = 220;
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const r = 1.6 + Math.random() * 0.6;
      pos[i * 3] = Math.cos(a) * r;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 2.6;
      pos[i * 3 + 2] = Math.sin(a) * r;
    }
    g.setAttribute("position", new THREE.BufferAttribute(pos, 3));
    return g;
  }, []);

  useFrame((state, delta) => {
    if (!group.current || !sparks.current) return;
    // Fly-in animation
    if (animate && !arrived.current) {
      zPos.current = THREE.MathUtils.lerp(zPos.current, 0, delta * 3);
      group.current.position.z = zPos.current;
      sparks.current.position.z = zPos.current;
      if (Math.abs(zPos.current) < 0.05) {
        zPos.current = 0;
        group.current.position.z = 0;
        sparks.current.position.z = 0;
        arrived.current = true;
      }
    }
    group.current.rotation.y += delta * 0.45;
    sparks.current.rotation.y -= delta * 0.25;
  });

  return (
    <>
      <ambientLight intensity={0.4} />
      <pointLight position={[3, 4, 4]} intensity={2.2} color={"#F0D080"} />
      <pointLight position={[-4, -2, 3]} intensity={1.2} color={"#C9A84C"} />

      <group ref={group} position={[0, 0, -20]}>
        {/* Shield body */}
        <mesh castShadow>
          <cylinderGeometry args={[1.25, 1.45, 0.18, 6]} />
          <meshStandardMaterial color={"#1A0A00"} metalness={0.85} roughness={0.25} emissive={"#3a2400"} emissiveIntensity={0.4} />
        </mesh>
        {/* Outer ring */}
        <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0.1, 0]}>
          <torusGeometry args={[1.45, 0.05, 16, 64]} />
          <meshStandardMaterial color={"#F0D080"} metalness={1} roughness={0.15} emissive={"#C9A84C"} emissiveIntensity={0.6} />
        </mesh>
        {/* Inner ring */}
        <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0.11, 0]}>
          <torusGeometry args={[0.55, 0.04, 16, 48]} />
          <meshStandardMaterial color={"#F0D080"} metalness={1} roughness={0.15} emissive={"#C9A84C"} emissiveIntensity={0.7} />
        </mesh>
        {/* Center gem */}
        <mesh position={[0, 0.18, 0]}>
          <octahedronGeometry args={[0.32, 0]} />
          <meshStandardMaterial color={"#F0D080"} metalness={1} roughness={0.05} emissive={"#F0D080"} emissiveIntensity={1.2} />
        </mesh>
        {/* House dividers */}
        {[0, Math.PI / 2].map((a, i) => (
          <mesh key={i} rotation={[Math.PI / 2, 0, a]} position={[0, 0.12, 0]}>
            <boxGeometry args={[2.6, 0.025, 0.025]} />
            <meshStandardMaterial color={"#C9A84C"} metalness={1} roughness={0.2} emissive={"#8B6914"} emissiveIntensity={0.6} />
          </mesh>
        ))}
      </group>

      <points ref={sparks} geometry={sparkGeo} position={[0, 0, -20]}>
        <pointsMaterial size={0.045} color={"#F0D080"} transparent opacity={0.85} sizeAttenuation depthWrite={false} blending={THREE.AdditiveBlending} />
      </points>
    </>
  );
};

const Crest3D = ({ size, animate }: { size: number; animate: boolean }) => (
  <div style={{ width: size, height: size }}>
    <Canvas
      camera={{ position: [0, 0, 5], fov: 45 }}
      dpr={[1, 1.6]}
      style={{ width: size, height: size }}
      resize={{ scroll: false, debounce: { scroll: 0, resize: 0 } }}
    >
      <CrestMesh animate={animate} />
    </Canvas>
  </div>
);

export default Crest3D;
