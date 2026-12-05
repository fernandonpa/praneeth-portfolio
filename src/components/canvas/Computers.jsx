import React, { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, useGLTF } from "@react-three/drei";

import CanvasLoader from "../Loader";
import { useInViewport } from "../../hooks/useInViewport";
import { useMediaQuery } from "../../hooks/useMediaQuery";

const MODEL_URL = `${import.meta.env.BASE_URL}desktop_pc/scene.gltf`;

const Computers = ({ isMobile }) => {
  const computer = useGLTF(MODEL_URL); // served from the public folder
  const meshRef = useRef();

  useFrame((state, delta) => {
    if (meshRef.current && isMobile) {
      meshRef.current.rotation.y += delta * 0.5; // Adjust rotation speed as needed
    }
  });

  return (
    <mesh ref={meshRef}>
      <hemisphereLight intensity={0.15} groundColor='black' />
      <spotLight
        position={[-20, 50, 10]}
        angle={0.12}
        penumbra={1}
        intensity={1}
        castShadow
        shadow-mapSize={1024}
      />
      <pointLight intensity={1} />
      <primitive
        object={computer.scene}
        scale={isMobile ? 0.75 : 0.75}
        position={isMobile ? [0, -3, 0] : [0, -3.25, -1.5]}
        rotation={isMobile ? [0, 0, 0] : [-0.01, -0.2, -0.1]}
      />
    </mesh>
  );
};

// Start downloading the model as soon as this module is evaluated.
useGLTF.preload(MODEL_URL);

const ComputersCanvas = () => {
  const isMobile = useMediaQuery("(max-width: 500px)");
  // Pause the render loop while the hero is scrolled out of view.
  const { ref, isVisible } = useInViewport("0px");

  return (
    <div ref={ref} className='w-full h-full'>
      <Canvas
        frameloop={isVisible ? "always" : "never"}
        shadows
        dpr={[1, 1.5]}
        camera={
          isMobile
            ? { position: [0, 0, 20], fov: 50 }
            : { position: [20, 3, 5], fov: 25 }
        }
      >
        <Suspense fallback={<CanvasLoader />}>
          {!isMobile && (
            <OrbitControls
              enableZoom={false}
              maxPolarAngle={Math.PI / 2}
              minPolarAngle={Math.PI / 2}
              autoRotate={true}
            />
          )}
          <Computers isMobile={isMobile} />
        </Suspense>
      </Canvas>
    </div>
  );
};

export default ComputersCanvas;
