// Lissajous trajectory — reconstructed reference implementation.
// See README.md and handbook chapter 05 for requirements and mathematics.
import { ball,cube,line,scatter,surface,panel,slider,button,note,groundPointer,picker } from '../../../src/lab-tools.js';
export default function build(ctx) {
  const {THREE:T,scene,camera,renderer,controls}=ctx;
  // Use separate frequencies and a phase offset on two axes.
  const fn=t=>new T.Vector3(3*Math.sin(3*t),0,2*Math.sin(2*t+Math.PI/3));line(T,scene,Array.from({length:301},(_,i)=>fn(i*2*Math.PI/300)));const m=ball(T,scene,.25,0xf5ad64);return t=>m.position.copy(fn(t));
}
