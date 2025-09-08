// Mail.jsx
import React, { useRef, useMemo } from 'react'
import { useGLTF } from '@react-three/drei'
import { SkeletonUtils } from 'three-stdlib'

export function Mail(props) {
  const group = useRef()
  const { scene } = useGLTF('/models/Mail-transformed.glb')
  const clone = useMemo(() => SkeletonUtils.clone(scene), [scene])

  return (
    <group ref={group} {...props} dispose={null}>
      <primitive object={clone} />
    </group>
  )
}

useGLTF.preload('/models/Mail-transformed.glb')
