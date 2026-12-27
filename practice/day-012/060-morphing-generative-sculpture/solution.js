// Morphing generative sculpture — reconstructed reference implementation.
// See README.md and handbook chapter 13 for requirements and mathematics.
import { ball,cube,line,scatter,surface,panel,slider,button,note,groundPointer,picker } from '../../../src/lab-tools.js';
export default function build(ctx) {
  const {THREE:T,scene,camera,renderer,controls}=ctx;
  // Store two deterministic positions per index and blend with a bounded sinusoidal progress.
  const n=300,A=[],B=[],ms=[];for(let i=0;i<n;i++){let angle=i*2.399963,y=1-2*i/(n-1),r=Math.sqrt(1-y*y);A.push(new T.Vector3(3*Math.cos(angle),0,3*Math.sin(angle)));B.push(new T.Vector3(3*r*Math.cos(angle),3*y,3*r*Math.sin(angle)));ms.push(ball(T,scene,.075));}return t=>ms.forEach((m,i)=>m.position.lerpVectors(A[i],B[i],.5+.5*Math.sin(t*.7)));
}
