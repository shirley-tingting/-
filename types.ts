import * as THREE from 'three';

export enum TreeMorphState {
  SCATTERED = 'SCATTERED',
  TREE_SHAPE = 'TREE_SHAPE'
}

export interface DualPosition {
  scatter: THREE.Vector3;
  tree: THREE.Vector3;
  rotation: THREE.Euler;
  scale: number;
  speed: number; // For floating animation
  phase: number; // Random start phase
}

// Shader uniforms type
export interface FoliageUniforms {
  uTime: { value: number };
  uMorph: { value: number }; // 0 = Scattered, 1 = Tree
  uColorPrimary: { value: THREE.Color };
  uColorSecondary: { value: THREE.Color };
}
