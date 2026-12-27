// Spatial index decoder — reconstructed reference implementation.
// See README.md and handbook chapter 13 for requirements and mathematics.
import { ball,cube,line,scatter,surface,panel,slider,button,note,groundPointer,picker } from '../../../src/lab-tools.js';
export default function build(ctx) {
  const {THREE:T,scene,camera,renderer,controls}=ctx;
  // Use division and remainder; center grid using column and row count.
  const p=panel('Grid index'),s=slider(p,'Index',0,47,17,1),ms=Array.from({length:48},(_,i)=>{let m=cube(T,scene,.6);m.position.set((i%8-3.5)*.8,0,(Math.floor(i/8)-2.5)*.8);return m;});return()=>{ms.forEach((m,i)=>m.material.color.set(i===+s.value?0xf4ad55:0x5a9cdd));note('row '+Math.floor(+s.value/8)+' / col '+(+s.value%8));};
}
