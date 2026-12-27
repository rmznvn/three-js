// Parametric torus generator — reconstructed reference implementation.
// See README.md and handbook chapter 06 for requirements and mathematics.
import { ball,cube,line,scatter,surface,panel,slider,button,note,groundPointer,picker } from '../../../src/lab-tools.js';
export default function build(ctx) {
  const {THREE:T,scene,camera,renderer,controls}=ctx;
  // Map two angular parameters and dispose old geometry on rebuild.
  const p=panel('Parametric torus'),R=slider(p,'Major radius',1.5,4,2.5,.1),r=slider(p,'Minor radius',.2,1.2,.55,.05);let m;const rebuild=()=>{if(m){scene.remove(m);m.geometry.dispose();m.material.dispose();}m=surface(T,scene,56,28,(u,v)=>new T.Vector3((+R.value+ +r.value*Math.cos(v*6.283))*Math.cos(u*6.283),+r.value*Math.sin(v*6.283),(+R.value+ +r.value*Math.cos(v*6.283))*Math.sin(u*6.283)));};R.oninput=r.oninput=rebuild;rebuild();
}
