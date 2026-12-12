import * as THREE from 'three';

import { useFrame, useThree } from '@react-three/fiber';
import { useMemo, useRef } from 'react';

import fragmentShader from '@/reference/canvas/background/shaders/fragmentShader';
import vertexShader from '@/reference/canvas/background/shaders/vertexShader';

const OFFSET_STEP = 0.00005;
const OFFSET_MAX = 5.0;
const OFFSET_MIN = 0.1;

function updateOffset(uniform, isIncreasing, step, min, max) {
  if (uniform.value >= max && isIncreasing.current) {
    isIncreasing.current = false;
  } else if (uniform.value <= min && !isIncreasing.current) {
    isIncreasing.current = true;
  }

  uniform.value += isIncreasing.current ? step : -step;
}

function Background() {
  const ref = useRef();
  const {size:windowSize} = useThree();

  const isOffsetXIncreasing = useRef(true);
  const isOffsetYIncreasing = useRef(true);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uColor1: { value: [.14,.20,.47] },
      uColor2: { value: [.025,.05,.21] },
      uColor3: { value: [.006,.012,.06] },
      uColorAccent: { value: new THREE.Color(20.0, 20.0, 20.0) },
      uLinesBlur: { value: 0.49 },
      uNoise: { value: 0.02 },
      uOffsetX: { value: 0.34 },
      uOffsetY: { value: 0.0 },
      uLinesAmount: { value: 5.0 },
      uPlaneRes: { value: new THREE.Vector2(windowSize.width, windowSize.height) },
      uMouse2D: { value: new THREE.Vector2(.25, .15) },
      uBackgroundScale: { value: 3.0 },
    }),
    [windowSize],
  );

  useFrame((state, delta) => {
    if (ref.current && ref.current.material && ref.current.material.uniforms) {
      const materialUniforms = ref.current.material.uniforms;
      materialUniforms.uTime.value += delta * 0.03;

      materialUniforms.uMouse2D.value.lerp(state.pointer,.005);
      updateOffset(materialUniforms.uOffsetX, isOffsetXIncreasing, OFFSET_STEP, OFFSET_MIN, OFFSET_MAX);
      updateOffset(materialUniforms.uOffsetY, isOffsetYIncreasing, OFFSET_STEP, OFFSET_MIN, OFFSET_MAX);
    }
  });

  return (
    <mesh ref={ref} frustumCulled={false} renderOrder={-100}>
      <planeGeometry args={[2, 2, 1, 1]} />
      <shaderMaterial
        attach="material"
        args={[
          {
            uniforms,
            depthTest:false,
            depthWrite:false,
            vertexShader,
            fragmentShader,
          },
        ]}
      />
    </mesh>
  );
}

export default Background;
