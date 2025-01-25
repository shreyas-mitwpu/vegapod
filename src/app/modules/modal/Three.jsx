import { Suspense, useRef, useState } from "react";
import { Canvas } from '@react-three/fiber';
import { OrbitControls, useGLTF, PerspectiveCamera, OrthographicCamera, Stage, AccumulativeShadows, RandomizedLight, Environment, Center, PresentationControls, MeshReflectorMaterial, Float } from '@react-three/drei'
import { Color, RectAreaLight } from "three";
import Model from "@/app/modules/modal/Pod-model";



function Three() {
    // const ref = useRef()
    // const { nodes, materials } = useGLTF('/untitled.gltf')
    const [tooltipCor, setTooltipCord] = useState({ x: '', y: '', visible: true })
    return (
        <div className="relative ">

            {/* <div className="absolute z-10 bg-gray-300 p-2"
            
            style={{
                left: tooltipCor.x,
                top: tooltipCor.y,
            }}>
                {tooltipCor.x} , {tooltipCor.y}
            </div>  */}



            <Canvas 
            camera={{ fov: 18 }}
            className="mx-auto rounded-xl"
                style={{ height: '70vh', width: '60vw' }}
                frameloop="demand">
                <color attach='background' args={['#101010']} />

                <OrthographicCamera far={0} near={1} />
                <Suspense fallback={'ss'}>
                    <ambientLight intensity={0} />
                    <ambientLight intensity={0.1} />
                    <directionalLight color="white" position={[0, 0, 5]} />
                    <directionalLight color="white" position={[5, -5, 0]} />
                    {/* <spotLight intensity={10} angle={0.1} penumbra={1} position={[10, 15, 10]} castShadow /> */}

                    <Stage environment={null} >
                        <Center top>
                            {/* <Float speed={2}
                                rotationIntensity={0}
                                floatIntensity={1}
                                floatingRange={[0.5, 1]}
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

                <Environment preset="city" background blur={1} />
            </Canvas>
        </div>
    )
}

export default Three






useGLTF.preload('/Three24.glb')