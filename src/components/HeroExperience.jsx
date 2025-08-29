import { Canvas } from "@react-three/fiber";
import { LaptopWithCode } from "./models/Laptop";
import { Sparkles } from "@react-three/drei";
import { OrbitControls } from "@react-three/drei"

const HeroExperience = () => {
  return (
    <Canvas>
      <ambientLight />
      <directionalLight position={[-2, 0, 3]} intensity={3} color={"#FF28D5"} />
      <directionalLight position={[2, 0, 3]} intensity={3} color={"#1C34FF"} />
      

      <group>
      <LaptopWithCode scale={1.25} position={[0.5, -1, 0]} />
      
      </group>
      <Sparkles count={100} size={2} speed={0.5} color={"pink"} scale={[10, 10, 2]} 
      />
    </Canvas>
  );
};

export default HeroExperience;
