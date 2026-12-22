import { Canvas } from "@react-three/fiber";
import { Environment, useGLTF } from "@react-three/drei";

import Logo3D from "./Logo3D";

import { logos } from "@/contents/ContactContent";

logos.forEach((logo) => {
  useGLTF.preload(logo.path);
});

const Scene3D = () => {
  return (
    <Canvas>
      <ambientLight intensity={5} />
      <Environment preset="park" />
      {logos.map(({ path, pos, link }, i) => (
        <Logo3D key={`logo-${i}`} path={path} pos={pos} link={link} />
      ))}
    </Canvas>
  );
};

export default Scene3D;
