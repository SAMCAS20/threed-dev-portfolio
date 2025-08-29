import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import { useState, useMemo } from "react";
import * as THREE from "three";
import { slides } from "../constants";

function ProjectorScene({ currentSlide }) {
  const screenWidth = 12;
  const screenHeight = 7;
  const distance = 10;

  // Load current slide texture
  const texture = useMemo(() => {
    const loader = new THREE.TextureLoader();
    return loader.load(slides[currentSlide].img);
  }, [currentSlide]);

  // Curved inward screen
  const segments = 32;
  const curvature = -2;
  const curvedPlane = useMemo(() => {
    const geometry = new THREE.PlaneGeometry(screenWidth, screenHeight, segments, segments);
    for (let i = 0; i < geometry.attributes.position.count; i++) {
      const x = geometry.attributes.position.getX(i);
      const z = -Math.pow(x / screenWidth * 2, 2) / curvature;
      geometry.attributes.position.setZ(i, z);
    }
    geometry.computeVertexNormals();
    return geometry;
  }, [screenWidth, screenHeight, segments, curvature]);

  return (
    <>
      {/* Projector body at the bottom */}
      <mesh position={[0, -screenHeight / 2 - 0.5, distance + 0.4]}>
        <boxGeometry args={[0.6, 0.4, 0.8]} />
        <meshStandardMaterial color="white" />
      </mesh>

      {/* Curved screen */}
      <mesh geometry={curvedPlane} position={[0, 0, 0]}>
        <meshStandardMaterial map={texture} />
      </mesh>
    </>
  );
}

export default function ProjectorProjects() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const nextSlide = () => setCurrentSlide((p) => (p + 1) % slides.length);
  const prevSlide = () =>
    setCurrentSlide((p) => (p - 1 + slides.length) % slides.length);

  return (
    <section className="relative w-full h-screen">
      <Canvas
        camera={{ position: [0, 3, 20], fov: 40 }}
        style={{ background: "transparent" }}
      >
        <ambientLight intensity={0.4} />
        <spotLight
          position={[0, 3, 20]}
          intensity={1.2}
          angle={0.25}
          penumbra={0.5}
          castShadow
        />
        <ProjectorScene currentSlide={currentSlide} />
        <OrbitControls enablePan={false} enableZoom={false} enableRotate={false} />
      </Canvas>

      {/* Arrow navigation */}
      <div className="absolute inset-0 flex justify-between items-center px-5 pointer-events-none">
        <button
          onClick={prevSlide}
          className="pointer-events-auto p-3 bg-black/40 rounded-full hover:bg-black/70 transition"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="white"
            className="w-8 h-8"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <button
          onClick={nextSlide}
          className="pointer-events-auto p-3 bg-black/40 rounded-full hover:bg-black/70 transition"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="white"
            className="w-8 h-8"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    </section>
  );
}
