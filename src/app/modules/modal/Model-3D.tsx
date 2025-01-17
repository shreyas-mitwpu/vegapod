import { Canvas } from "@react-three/fiber";
import { OrbitControls, useGLTF } from "@react-three/drei";

const Model = () => {
  const { scene } = useGLTF("/pod-model.gltf"); // Replace with your file path
//   return <primitive object={scene} />;
  return(
    <div className="">+
      <Canvas className="">
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 5]} intensity={1} />
        <primitive object={scene} />
        <OrbitControls />
      </Canvas>
    </div>
  )
};

export default Model;
