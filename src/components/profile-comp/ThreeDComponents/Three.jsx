import { Suspense, useEffect, useRef, useState } from "react";
import { Canvas } from '@react-three/fiber';
import { OrbitControls, useGLTF, PerspectiveCamera, OrthographicCamera, Stage, AccumulativeShadows, RandomizedLight, Environment, Center, PresentationControls, MeshReflectorMaterial, Float } from '@react-three/drei'
import { Color, RectAreaLight } from "three";
import Model from "@/components/profile-comp/ThreeDComponents/Model";



function Three() {
    // const ref = useRef()
    // const { nodes, materials } = useGLTF('/untitled.gltf')
    useEffect(() => {

    }, [])

    return (
        <div className="relative rounded-lg overflow-hidden">

            <div className="w-40 p-2 bg-muted/30 backdrop-blur-md absolute z-40 rounded-lg mt-2 ml-2">
                x:
                y:
            </div>


            <Canvas
                camera={{ fov: 18 }}
                className="mx-auto rounded-xl"
                style={{ height: '72vh', width: '85vw' }}
                frameloop="demand"
            // transparent
            >
                {/* <color attach='background' args={['#101010']} /> */}

                <OrthographicCamera far={0} near={1} />
                <Suspense fallback={'ss'}>
                    <ambientLight intensity={1.4} />
                    <directionalLight color="white" position={[0, 0, 5]} />
                    <directionalLight color="white" position={[5, -5, 0]} />
                    {/* <spotLight intensity={10} angle={0.1} penumbra={1} position={[10, 15, 10]} castShadow /> */}

                    <Stage environment={null} >
                        <Center top>
                            {/* <Float speed={2}
                                rotationIntensity={1}
                                floatIntensity={1}
                                floatingRange={[0, 0.5]}
                            > */}
                            {/* <Model/> */}
                            <>

                                <Model aeroshell={true} />
                            </>
                            {/* </Float> */}
                        </Center>

                    </Stage>



                    <OrbitControls enablePan={true} enableZoom={true} enableRotate={true} />
                </Suspense>
                <AccumulativeShadows>
                    <RandomizedLight position={[2, 5, 5]} />

                </AccumulativeShadows>

                {/* <Environment preset="city" background blur={1} /> */}
            </Canvas>
        </div>
    )
}

export default Three






useGLTF.preload('/Three24.glb')