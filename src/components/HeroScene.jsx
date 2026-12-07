import { Canvas, useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import { useMediaQuery } from "react-responsive";
import { easing } from "maath";
import { Suspense } from "react";
import { Astronaut } from "./Astronaut";
import Loader from "./Loader";

const HeroScene = ({ introReady }) => {
  const isMobile = useMediaQuery({ maxWidth: 853 });

  return (
    <figure className="absolute inset-0" style={{ width: "100vw", height: "100vh" }}>
      <Canvas camera={{ position: [0, 1, 3] }}>
        <Suspense fallback={<Loader />}>
          <Float>
            <Astronaut
              startEntrance={introReady}
              scale={isMobile ? 0.23 : undefined}
              position={isMobile ? [0, -1.5, 0] : undefined}
            />
          </Float>
          <Rig />
        </Suspense>
      </Canvas>
    </figure>
  );
};

function Rig() {
  return useFrame((state, delta) => {
    easing.damp3(
      state.camera.position,
      [state.mouse.x / 10, 1 + state.mouse.y / 10, 3],
      0.5,
      delta,
    );
  });
}

export default HeroScene;
