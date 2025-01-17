import { Canvas } from "@react-three/fiber";
import { OrbitControls, useGLTF } from "@react-three/drei";
// import * as THREE from 'three';
// import { useEffect } from "react";

const Model = () => {
  const { scene } = useGLTF("/pod-model.gltf"); // Replace with your file path
  //   console.log(scene);

//   useEffect(() => {
//     // Create a bounding box for the entire model
//     const box = new THREE.Box3().setFromObject(scene);
//     const center = box.getCenter(new THREE.Vector3());

//     // Center the model by adjusting its position
//     scene.position.set(-center.x, -center.y, -center.z);

//     // Optionally, adjust camera position to better fit the model
//     const cameraPosition = new THREE.Vector3(0, 2, 5);
//     cameraPosition.setLength(Math.max(box.max.x, box.max.y, box.max.z) * 2); // Adjust camera distance based on model size
//   }, [scene]);

  return (
    <div>
      <Canvas
        className="bg-gray-200 rounded-xl"
        onWheel={(e) => e.stopPropagation()}
        style={{ height: "60vh", width: "50vw" }}
        camera={{ position: [0, 0, 4], fov: 30 }}
      >
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 5]} intensity={1} />
        <primitive object={scene} />
        <OrbitControls enableZoom={true} />
      </Canvas>
    </div>
  );
};

export default Model;
