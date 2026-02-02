import React, { Suspense, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { Environment, Loader, OrbitControls } from '@react-three/drei'
import { Island } from '../models/Island'
import { Sky } from '../models/Sky'
import { Plane } from '../models/Plane'
import { Bird } from '../models/Bird'
import HomeInfo from '../components/HomeInfo'

const Home = ()=> {

  const [isRotating, setisRotating] = useState(false)
  const [currentStage, setCurrentStage] = useState(1);

  const adjustIslandForScreenSize  = ()=>{
    let screenScale = null;
    let screenPosition = [0,-6.6, -43];
    let rotation = [0.1,4.7,0];

    if(window.innerWidth < 786){
      screenScale = [0.9,0.9,0.9];
      screenPosition = [0,-6.5,-43];  
     }else{
      screenScale = [1,1,1];
      screenPosition = [0,-6.5,-43];
     }
     return [screenScale,screenPosition, rotation]
  }

  const adjustPlaneForScreenSize  = ()=>{
    let screenScale ;
    let screenPosition ;
  

    if(window.innerWidth < 786){
      screenScale = [1.5,1.5,1.5];
      screenPosition = [0,-1,0];  
     }else{
      screenScale = [3,3,3];
      screenPosition = [0,-4,-4];
     }
     return [screenScale,screenPosition]
  }

  const [islandSclae, islandPosition, islandRotation] = adjustIslandForScreenSize();

  const [paneScale, planePosition] = adjustPlaneForScreenSize();

  return (
    <section className={`w-full h-screen relative ${isRotating ? 'cursor-grabbing': 'cursor-grab'} `}>

      <div className="absolute top-28 left-0 right-0 z-10 flex items-center justify-center">
        {currentStage && <HomeInfo currentStage={currentStage} />}
      </div>
   
      <Canvas className="w-full h-full bg-transparent"  camera={{ position: [0, 0, 10], fov: 45 }}>

        
        <Suspense fallback={null}>
          <OrbitControls enableRotate={false} />
          <ambientLight intensity={0.6} />
          <directionalLight position={[1,1,1]} intensity={0.9} />
          <hemisphereLight skyColor="#b1e1ff" groundColor="#000000" intensity={0.03} />
          
          <Sky isRotating={isRotating} />
          <Plane 
          isRotating={isRotating}
          planeSclae={paneScale} 
          planePosition={planePosition}
          rotation={[0,20,0]}
          />
          <Bird/>
          <Island 
          position = {islandPosition}
          scale = {islandSclae}
          rotation = {islandRotation}
          isRotating={isRotating}
          setCurrentStage={setCurrentStage}
          setIsRotating={setisRotating}
          
          />
        </Suspense>

      </Canvas>

      <Loader />

    </section>
  )
}

export default Home
