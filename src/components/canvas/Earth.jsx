import React, { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, useGLTF } from "@react-three/drei";

import CanvasLoader from "../Loader";
import { useInViewport } from "../../hooks/useInViewport";

const MODEL_URL = `${import.meta.env.BASE_URL}planet/scene.gltf`;

const Earth = () => {
  const earth = useGLTF(MODEL_URL);

  return (
    <primitive object={earth.scene} scale={2.5} position-y={0} rotation-y={0} />
  );
};

const EarthCanvas = () => {
  // The planet sits at the bottom of the page: mount the canvas (and download
  // the model) only when the user gets close, and pause it when scrolled away.
  const { ref, isVisible, hasBeenVisible } = useInViewport("300px");

  return (
    <div ref={ref} className='w-full h-full'>
      {hasBeenVisible && (
        <Canvas
          shadows
          frameloop={isVisible ? "demand" : "never"}
          dpr={[1, 1.5]}
          camera={{
            fov: 49,
            near: 0.1,
            far: 200,
            position: [-4, 3, 6],
          }}
        >
          <Suspense fallback={<CanvasLoader />}>
            <OrbitControls
              autoRotate
              enableZoom={false}
              maxPolarAngle={Math.PI / 2}
              minPolarAngle={Math.PI / 2}
            />
            <Earth />
          </Suspense>
        </Canvas>
      )}
    </div>
  );
};

export default EarthCanvas;
