// Interactive particle attraction — reconstructed reference implementation.
// See README.md and handbook chapter 03 for requirements and mathematics.
import { ball,cube,line,scatter,surface,panel,slider,button,note,groundPointer,picker } from '../../../src/lab-tools.js';
export default function build(ctx) {
  const {THREE:T,scene,camera,renderer,controls}=ctx;
  // Map cursor through a ray-plane intersection; damp positions toward target.
  const pointer=groundPointer(ctx), originals=Array.from({length:200},()=>new T.Vector3((Math.random()-.5)*10,0,(Math.random()-.5)*10));const points=originals.map(p=>{let m=ball(T,scene,.07);m.position.copy(p);return m});return(t,dt)=>points.forEach((m,i)=>{let target=pointer.active?pointer.point.clone().lerp(originals[i],.35):originals[i];m.position.lerp(target,1-Math.exp(-2*dt));});
}
