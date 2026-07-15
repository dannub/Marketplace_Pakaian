"use client";

import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, useTexture } from "@react-three/drei";

/**
 * Simulated "360° spin" — we don't have real 3D garment models, so the
 * product's two photos are mapped onto a thin double-sided card mesh that
 * the shopper can drag to rotate (plus a gentle auto-rotate).
 */
function RotatingCard({ frontUrl, backUrl }: { frontUrl: string; backUrl: string }) {
  const [frontTex, backTex] = useTexture([frontUrl, backUrl]);
  return (
    <group>
      <mesh position={[0, 0, 0.01]}>
        <planeGeometry args={[2.1, 3]} />
        <meshBasicMaterial map={frontTex} toneMapped={false} />
      </mesh>
      <mesh position={[0, 0, -0.01]} rotation={[0, Math.PI, 0]}>
        <planeGeometry args={[2.1, 3]} />
        <meshBasicMaterial map={backTex} toneMapped={false} />
      </mesh>
    </group>
  );
}

export default function Product360Canvas({ frontUrl, backUrl }: { frontUrl: string; backUrl: string }) {
  return (
    <Canvas camera={{ position: [0, 0, 4.2], fov: 35 }} dpr={[1, 1.5]} gl={{ antialias: true, alpha: true }}>
      <ambientLight intensity={1.3} />
      <Suspense fallback={null}>
        <RotatingCard frontUrl={frontUrl} backUrl={backUrl} />
      </Suspense>
      <OrbitControls
        enableZoom={false}
        enablePan={false}
        minPolarAngle={Math.PI / 2}
        maxPolarAngle={Math.PI / 2}
        autoRotate
        autoRotateSpeed={2}
        rotateSpeed={0.6}
      />
    </Canvas>
  );
}
