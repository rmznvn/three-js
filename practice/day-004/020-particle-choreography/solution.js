// Particle choreography — reconstructed reference implementation.
// See README.md and handbook chapter 05 for requirements and mathematics.
import { ball,cube,line,scatter,surface,panel,slider,button,note,groundPointer,picker } from '../../../src/lab-tools.js';
export default function build(ctx) {
  const {THREE:T,scene,camera,renderer,controls}=ctx;
  // Use each particle index to compute its angle and phase.
  const n=300,ps=Array.from({length:n},()=>ball(T,scene,.045,0x81d5e0));return t=>ps.forEach((m,i)=>{let a=i/n*2*Math.PI,r=2+(i%5)*.45;m.position.set(r*Math.cos(a+t*.2),.5*Math.sin(a*4-t*2+i%5),r*Math.sin(a+t*.2));});
}
