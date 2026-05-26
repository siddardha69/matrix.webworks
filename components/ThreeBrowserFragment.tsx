"use client";

import { useRef, useEffect } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Edges } from "@react-three/drei";
import * as THREE from "three";
import { gsap } from "@/lib/gsap";

function ProceduralBrowser() {
  const groupRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const gridRef = useRef<THREE.LineSegments>(null);

  useEffect(() => {
    if (!groupRef.current) return;

    const ctx = gsap.context(() => {
      // Rotation scroll integration
      gsap.to(groupRef.current!.rotation, {
        y: Math.PI * 2,
        x: Math.PI * 0.1,
        z: -Math.PI * 0.05,
        ease: "none",
        scrollTrigger: {
          trigger: "#craft",
          start: "top top",
          end: "+=400%",
          scrub: 1,
        }
      });

      // Scale scroll integration
      gsap.to(groupRef.current!.scale, {
        x: 1.6,
        y: 1.6,
        z: 1.6,
        ease: "power1.inOut",
        scrollTrigger: {
          trigger: "#craft",
          start: "top top",
          end: "+=400%",
          scrub: 1,
        }
      });
    });

    return () => ctx.revert();
  }, []);

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;
    // Gentle floating animation
    groupRef.current.position.y = Math.sin(t * 0.5) * 0.25;

    // Slowly rotate the inner technical grid
    if (gridRef.current) {
      gridRef.current.rotation.y = t * 0.05;
      gridRef.current.rotation.x = t * 0.02;
    }
  });

  return (
    <group ref={groupRef} scale={[1, 1, 1]}>
      {/* 1. Main Glass Browser Panel */}
      <mesh ref={coreRef}>
        <boxGeometry args={[4, 2.5, 0.15]} />
        <meshPhysicalMaterial
          color="#F5F2EF"
          roughness={0.15}
          metalness={0.05}
          transmission={0.65}
          thickness={0.8}
          clearcoat={1.0}
          clearcoatRoughness={0.1}
          transparent
          opacity={0.8}
        />
        {/* Glowing electric blue outline */}
        <Edges scale={1.0} threshold={15} color="#4A6CF7" lineWidth={1.5} />
      </mesh>

      {/* 2. Top Bar Divider */}
      <mesh position={[0, 0.95, 0.08]}>
        <boxGeometry args={[3.96, 0.02, 0.02]} />
        <meshBasicMaterial color="#4A6CF7" opacity={0.5} transparent />
      </mesh>

      {/* 3. Sleek Browser Window Dots */}
      <group position={[-1.6, 1.1, 0.09]}>
        <mesh position={[0, 0, 0]}>
          <circleGeometry args={[0.05, 16]} />
          <meshBasicMaterial color="#FF5F56" />
        </mesh>
        <mesh position={[0.15, 0, 0]}>
          <circleGeometry args={[0.05, 16]} />
          <meshBasicMaterial color="#FFBD2E" />
        </mesh>
        <mesh position={[0.3, 0, 0]}>
          <circleGeometry args={[0.05, 16]} />
          <meshBasicMaterial color="#27C93F" />
        </mesh>
      </group>

      {/* 4. Sleek Search Bar */}
      <mesh position={[0, 1.1, 0.09]}>
        <planeGeometry args={[1.5, 0.12]} />
        <meshBasicMaterial color="#FDFDFD" opacity={0.3} transparent />
        <Edges color="#C8BAAB" lineWidth={0.5} />
      </mesh>

      {/* 5. Floating Abstract Inner Code Matrix/Grid */}
      <lineSegments ref={gridRef} position={[0, -0.15, 0.1]}>
        <wireframeGeometry>
          <boxGeometry args={[3.4, 1.6, 0.8]} />
        </wireframeGeometry>
        <lineBasicMaterial color="#4A6CF7" transparent opacity={0.18} />
      </lineSegments>

      {/* 6. Glowing Abstract Nodes */}
      <group position={[0, -0.15, 0.2]}>
        <mesh position={[-0.8, 0.3, 0]}>
          <sphereGeometry args={[0.06, 16, 16]} />
          <meshBasicMaterial color="#4A6CF7" />
        </mesh>
        <mesh position={[0.8, -0.3, 0]}>
          <sphereGeometry args={[0.06, 16, 16]} />
          <meshBasicMaterial color="#C8BAAB" />
        </mesh>
        <mesh position={[0, 0.1, 0.1]}>
          <sphereGeometry args={[0.08, 16, 16]} />
          <meshBasicMaterial color="#4A6CF7" />
        </mesh>
      </group>
    </group>
  );
}

function RenderController() {
  const { gl } = useThree();
  const isVisibleRef = useRef(true);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisibleRef.current = entry.isIntersecting;
      },
      { threshold: 0.01 }
    );
    const section = document.getElementById("craft");
    if (section) observer.observe(section);
    return () => observer.disconnect();
  }, [gl]);

  useFrame(({ gl: renderer }) => {
    if (!isVisibleRef.current) {
      renderer.clear();
      return;
    }
  });

  return null;
}

export default function ThreeBrowserFragment() {
  return (
    <div className="w-full h-full" aria-hidden="true">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 45 }}
        dpr={[1, 1.5]}
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
          stencil: false,
          depth: true,
        }}
      >
        <fog attach="fog" args={["#F0ECEB", 4, 12]} />
        <ambientLight intensity={0.6} color="#ffffff" />
        
        {/* Balanced studio lighting highlights */}
        <directionalLight
          position={[5, 8, 5]}
          intensity={1.5}
          color="#ffffff"
        />
        <directionalLight
          position={[-5, 3, -2]}
          intensity={0.6}
          color="#D2C8C0"
        />
        <pointLight position={[0, 0, 2]} intensity={0.8} color="#4A6CF7" />

        <ProceduralBrowser />
        <RenderController />
      </Canvas>
    </div>
  );
}
