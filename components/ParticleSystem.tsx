
import React, { useRef, useMemo, useEffect } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { TemplateType, GestureState } from '../types';

interface ParticleSystemProps {
  template: TemplateType;
  color: string;
  gesture: GestureState;
}

const ParticleSystem: React.FC<ParticleSystemProps> = ({ template, color, gesture }) => {
  const pointsRef = useRef<THREE.Points>(null!);
  const count = 10000;
  
  // Smoothing refs to prevent jitter from API latency
  const smoothedRotation = useRef(0);
  const smoothedPosition = useRef(new THREE.Vector3(0, 0, 0));
  const smoothedExpansion = useRef(0.5);
  const smoothedScale = useRef(1.0);

  const positions = useMemo(() => new Float32Array(count * 3), [count]);
  const targetPositions = useMemo(() => new Float32Array(count * 3), [count]);

  const generateTemplate = (type: TemplateType) => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      let x = 0, y = 0, z = 0;

      if (type === 'hearts') {
        const t = Math.random() * Math.PI * 2;
        x = 16 * Math.pow(Math.sin(t), 3);
        y = 13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t);
        z = (Math.random() - 0.5) * 5;
        const s = 0.25;
        arr[i3] = x * s;
        arr[i3 + 1] = y * s;
        arr[i3 + 2] = z * s;
      } else if (type === 'flowers') {
        const angle = i * 0.08;
        const radius = Math.sqrt(i) * 0.12;
        x = Math.cos(angle) * radius;
        y = Math.sin(angle) * radius;
        z = Math.sin(radius * 1.5) * 0.8;
        arr[i3] = x;
        arr[i3 + 1] = y;
        arr[i3 + 2] = z;
      } else if (type === 'fire') {
        arr[i3] = (Math.random() - 0.5) * 5;
        arr[i3 + 1] = Math.random() * 10 - 5;
        arr[i3 + 2] = (Math.random() - 0.5) * 5;
      } else if (type === 'saturn') {
        if (i < count * 0.5) {
          const phi = Math.acos(-1 + (2 * i) / (count * 0.5));
          const theta = Math.sqrt(count * 0.5 * Math.PI) * phi;
          arr[i3] = Math.cos(theta) * Math.sin(phi) * 2.5;
          arr[i3 + 1] = Math.sin(theta) * Math.sin(phi) * 2.5;
          arr[i3 + 2] = Math.cos(phi) * 2.5;
        } else {
          const r = 4 + Math.random() * 3;
          const theta = Math.random() * Math.PI * 2;
          arr[i3] = Math.cos(theta) * r;
          arr[i3 + 1] = (Math.random() - 0.5) * 0.2;
          arr[i3 + 2] = Math.sin(theta) * r;
        }
      } else if (type === 'fireworks') {
        const r = Math.random() * 6;
        const phi = Math.acos(-1 + Math.random() * 2);
        const theta = Math.random() * Math.PI * 2;
        arr[i3] = r * Math.sin(phi) * Math.cos(theta);
        arr[i3 + 1] = r * Math.sin(phi) * Math.sin(theta);
        arr[i3 + 2] = r * Math.cos(phi);
      }
    }
    return arr;
  };

  useEffect(() => {
    const newTargets = generateTemplate(template);
    targetPositions.set(newTargets);
  }, [template]);

  useFrame((state, delta) => {
    const posAttr = pointsRef.current.geometry.attributes.position;
    const time = state.clock.getElapsedTime();

    // 1. Interpolate Gesture Values for Smoothness
    const lerpFactor = 0.08; 
    const targetExpansion = gesture.isClosed ? 0.05 : (gesture.expansion || 0.5);
    const targetRotation = (gesture.rotation || 0) * (Math.PI / 180);
    const targetPos = new THREE.Vector3(gesture.positionX || 0, -(gesture.positionY || 0), 0);
    const targetScale = gesture.scale || 1.0;

    smoothedExpansion.current += (targetExpansion - smoothedExpansion.current) * lerpFactor;
    smoothedRotation.current += (targetRotation - smoothedRotation.current) * lerpFactor;
    smoothedPosition.current.lerp(targetPos, lerpFactor);
    smoothedScale.current += (targetScale - smoothedScale.current) * lerpFactor;

    // 2. Apply Global Object Transformations
    pointsRef.current.position.copy(smoothedPosition.current);
    pointsRef.current.rotation.z = smoothedRotation.current;
    pointsRef.current.scale.setScalar(smoothedScale.current);

    // 3. Apply Local Particle Morphing & Expansion
    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      
      // Expansion logic: Scale individual target positions relative to the center
      // Hand closed (low expansion) pulls them to center. Hand open (high expansion) pushes them away.
      const expMult = 0.2 + smoothedExpansion.current * 2.5;
      const tx = targetPositions[i3] * expMult;
      const ty = targetPositions[i3 + 1] * expMult;
      const tz = targetPositions[i3 + 2] * expMult;

      // Smoothly morph to current frame's calculated target
      posAttr.array[i3] += (tx - posAttr.array[i3]) * 0.15;
      posAttr.array[i3 + 1] += (ty - posAttr.array[i3 + 1]) * 0.15;
      posAttr.array[i3 + 2] += (tz - posAttr.array[i3 + 2]) * 0.15;

      // Add subtle constant motion
      if (template === 'fire') {
        posAttr.array[i3 + 1] += 0.04 + (smoothedExpansion.current * 0.1);
        if (posAttr.array[i3 + 1] > 6) posAttr.array[i3 + 1] = -6;
      }
    }

    posAttr.needsUpdate = true;
    pointsRef.current.rotation.y += 0.005; // Base passive rotation
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.07}
        color={new THREE.Color(color)}
        transparent
        opacity={0.9}
        blending={THREE.AdditiveBlending}
        sizeAttenuation
        depthWrite={false}
      />
    </points>
  );
};

export default ParticleSystem;
