import React, { useRef, useMemo, useState, useEffect } from "react";
import { useFrame, useGraph } from "@react-three/fiber";
import { useGLTF, useAnimations, useProgress } from "@react-three/drei";
import { SkeletonUtils } from "three-stdlib";
import * as THREE from "three";

export function LaptopWithCode(props) {
  const group = useRef();
  const { progress, total } = useProgress();
  const [introDone, setIntroDone] = useState(false);
  const targetRot = useRef({ x: 0, y: 0 });
  const mouse = useRef(new THREE.Vector2());

  // Load GLB
  const { scene, animations } = useGLTF("/models/laptop-with-code-transformed.glb");
  const clone = useMemo(() => SkeletonUtils.clone(scene), [scene]);
  const { nodes, materials } = useGraph(clone);
  const { actions, names } = useAnimations(animations, group);

  // --- Play lid opening animation ---
  useEffect(() => {
    if (!actions || !names || names.length === 0) return;
    const clipName = names[0]; // first animation clip
    const action = actions[clipName];
    if (action) {
      action.reset();
      action.setLoop(THREE.LoopOnce, 1);
      action.clampWhenFinished = true; // keep lid open
      action.timeScale = 0.5; // slower
      action.play();
      setTimeout(() => setIntroDone(true), action.getClip().duration * 1000 / action.timeScale);
    }
  }, [actions, names]);

  // --- Mouse tilt after animation ---
  useEffect(() => {
    if (!introDone) return;
    const handleMouseMove = (e) => {
      mouse.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouse.current.y = -(e.clientY / window.innerHeight) * 2 + 1;
      targetRot.current.x = mouse.current.y * 0.2;
      targetRot.current.y = mouse.current.x * 0.5;
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [introDone]);

  // Smoothly interpolate rotation
  useFrame(() => {
    if (!group.current || !introDone) return;
    group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, targetRot.current.x, 0.1);
    group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, targetRot.current.y, 0.1);
  });

  return (
    <group ref={group} {...props} dispose={null}>
      <primitive object={nodes.GLTF_created_0_rootJoint} />
      <skinnedMesh name="Object_16" geometry={nodes.Object_16.geometry} material={materials.PaletteMaterial001} skeleton={nodes.Object_16.skeleton} />
      <skinnedMesh name="Object_19" geometry={nodes.Object_19.geometry} material={materials.motif} skeleton={nodes.Object_19.skeleton} />
      <skinnedMesh name="Object_22" geometry={nodes.Object_22.geometry} material={materials.PaletteMaterial002} skeleton={nodes.Object_22.skeleton} />
      <skinnedMesh name="Object_25" geometry={nodes.Object_25.geometry} material={materials.motif_non} skeleton={nodes.Object_25.skeleton} />
      <skinnedMesh name="Object_28" geometry={nodes.Object_28.geometry} material={materials.PaletteMaterial002} skeleton={nodes.Object_28.skeleton} />
      <skinnedMesh name="Object_31" geometry={nodes.Object_31.geometry} material={materials.PaletteMaterial002} skeleton={nodes.Object_31.skeleton} />
      <skinnedMesh name="Object_34" geometry={nodes.Object_34.geometry} material={materials.PaletteMaterial003} skeleton={nodes.Object_34.skeleton} />
      <skinnedMesh name="Object_37" geometry={nodes.Object_37.geometry} material={materials.PaletteMaterial002} skeleton={nodes.Object_37.skeleton} />
      <skinnedMesh name="Object_40" geometry={nodes.Object_40.geometry} material={materials.PaletteMaterial002} skeleton={nodes.Object_40.skeleton} />
      <skinnedMesh name="Object_43" geometry={nodes.Object_43.geometry} material={materials.PaletteMaterial001} skeleton={nodes.Object_43.skeleton} />
      <skinnedMesh name="Object_46" geometry={nodes.Object_46.geometry} material={materials.PaletteMaterial001} skeleton={nodes.Object_46.skeleton} />
      <skinnedMesh name="Object_49" geometry={nodes.Object_49.geometry} material={materials.PaletteMaterial001} skeleton={nodes.Object_49.skeleton} />
      <skinnedMesh name="Object_52" geometry={nodes.Object_52.geometry} material={materials.PaletteMaterial002} skeleton={nodes.Object_52.skeleton} />
      <skinnedMesh name="Object_55" geometry={nodes.Object_55.geometry} material={materials.PaletteMaterial002} skeleton={nodes.Object_55.skeleton} />
      <skinnedMesh name="Object_58" geometry={nodes.Object_58.geometry} material={materials.PaletteMaterial002} skeleton={nodes.Object_58.skeleton} />
      <skinnedMesh name="Object_61" geometry={nodes.Object_61.geometry} material={materials.PaletteMaterial002} skeleton={nodes.Object_61.skeleton} />
      <skinnedMesh name="Object_64" geometry={nodes.Object_64.geometry} material={materials.PaletteMaterial002} skeleton={nodes.Object_64.skeleton} />
      <skinnedMesh name="Object_67" geometry={nodes.Object_67.geometry} material={materials.PaletteMaterial002} skeleton={nodes.Object_67.skeleton} />
      <skinnedMesh name="Object_70" geometry={nodes.Object_70.geometry} material={materials.PaletteMaterial002} skeleton={nodes.Object_70.skeleton} />
      <skinnedMesh name="Object_73" geometry={nodes.Object_73.geometry} material={materials.PaletteMaterial002} skeleton={nodes.Object_73.skeleton} />
      <skinnedMesh name="Object_76" geometry={nodes.Object_76.geometry} material={materials.material_16} skeleton={nodes.Object_76.skeleton} />
      <skinnedMesh name="Object_79" geometry={nodes.Object_79.geometry} material={materials.motif_v23} skeleton={nodes.Object_79.skeleton} />
      <skinnedMesh name="Object_82" geometry={nodes.Object_82.geometry} material={materials.PaletteMaterial004} skeleton={nodes.Object_82.skeleton} />
      <skinnedMesh name="Object_85" geometry={nodes.Object_85.geometry} material={materials.PaletteMaterial001} skeleton={nodes.Object_85.skeleton} />
      <skinnedMesh name="Object_88" geometry={nodes.Object_88.geometry} material={materials.PaletteMaterial001} skeleton={nodes.Object_88.skeleton} />
      <skinnedMesh name="Object_91" geometry={nodes.Object_91.geometry} material={materials.motif} skeleton={nodes.Object_91.skeleton} />
      <skinnedMesh name="Object_94" geometry={nodes.Object_94.geometry} material={materials.motif_2} skeleton={nodes.Object_94.skeleton} />
      <skinnedMesh name="Object_97" geometry={nodes.Object_97.geometry} material={materials.PaletteMaterial002} skeleton={nodes.Object_97.skeleton} />
      <skinnedMesh name="Object_100" geometry={nodes.Object_100.geometry} material={materials.PaletteMaterial005} skeleton={nodes.Object_100.skeleton} />
      <skinnedMesh name="Object_103" geometry={nodes.Object_103.geometry} material={materials.layar} skeleton={nodes.Object_103.skeleton} />
      <skinnedMesh name="Object_106" geometry={nodes.Object_106.geometry} material={materials.PaletteMaterial004} skeleton={nodes.Object_106.skeleton} />
      <skinnedMesh name="Object_109" geometry={nodes.Object_109.geometry} material={materials.PaletteMaterial004} skeleton={nodes.Object_109.skeleton} />
      <skinnedMesh name="Object_112" geometry={nodes.Object_112.geometry} material={materials.PaletteMaterial005} skeleton={nodes.Object_112.skeleton} />
    </group>
  );
}

useGLTF.preload("/models/laptop-with-code-transformed.glb");
