// Particle system basics — reconstructed reference implementation.
// See README.md and handbook chapter 07 for requirements and mathematics.
import { ball,cube,line,scatter,surface,panel,slider,button,note,groundPointer,picker } from '../../../src/lab-tools.js';
export default function build(ctx) {
  const {THREE:T,scene,camera,renderer,controls}=ctx;
  // Store x,y,z consecutively in Float32Array.
  scatter(T,scene,1000,()=>new T.Vector3((Math.random()-.5)*6,(Math.random()-.5)*6,(Math.random()-.5)*6));
}
