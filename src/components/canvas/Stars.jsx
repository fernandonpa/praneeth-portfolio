import { useState, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial } from "@react-three/drei";
import * as random from "maath/random/dist/maath-random.esm";

import { useInViewport } from "../../hooks/useInViewport";

const STAR_COUNT = 667; // same density as before (2001 floats / 3 per star)

const Stars = (props) => {
  const ref = useRef();
  const [sphere] = useState(() =>
    random.inSphere(new Float32Array(STAR_COUNT * 3), { radius: 1.2 })
  );

  useFrame((state, delta) => {
    ref.current.rotation.x -= delta / 15;
    ref.current.rotation.y -= delta / 20;
  });

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={sphere} stride={3} frustumCulled {...props}>
        <PointMaterial
          transparent
          color='#915EFF'
          size={0.003}
          sizeAttenuation={true}
          depthWrite={false}
        />
      </Points>
    </group>
  );
};

const StarsCanvas = () => {
  // Decorative background at the bottom of the page: mount lazily and pause
  // the animation loop whenever it is not on screen.
  const { ref, isVisible, hasBeenVisible } = useInViewport("300px");

  return (
    <div ref={ref} className='w-full h-auto absolute inset-0 z-[-1]'>
      {hasBeenVisible && (
        <Canvas
          camera={{ position: [0, 0, 1] }}
          dpr={[1, 1.5]}
          frameloop={isVisible ? "always" : "never"}
        >
          <Stars />
        </Canvas>
      )}
    </div>
  );
};

export default StarsCanvas;
