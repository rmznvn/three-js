// Elliptical movement and orientation — reconstructed reference implementation.
// See README.md and handbook chapter 02 for requirements and mathematics.
import { ball,cube,line,scatter,surface,panel,slider,button,note,groundPointer,picker } from '../../../src/lab-tools.js';
export default function build(ctx) {
  const {THREE:T,scene,camera,renderer,controls}=ctx;
  // Derivative of (a cos t, b sin t) is (−a sin t,b cos t).
  const m=cube(T,scene,.6,0x69a9fa);m.scale.z=2;line(T,scene,Array.from({length:101},(_,i)=>new T.Vector3(4*Math.cos(i*Math.PI/50),0,2*Math.sin(i*Math.PI/50))));return t=>{m.position.set(4*Math.cos(t),0,2*Math.sin(t));m.lookAt(m.position.clone().add(new T.Vector3(-4*Math.sin(t),0,2*Math.cos(t))));};
}
