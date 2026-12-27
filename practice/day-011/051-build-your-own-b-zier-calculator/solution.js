// Build your own Bézier calculator — reconstructed reference implementation.
// See README.md and handbook chapter 12 for requirements and mathematics.
import { ball,cube,line,scatter,surface,panel,slider,button,note,groundPointer,picker } from '../../../src/lab-tools.js';
export default function build(ctx) {
  const {THREE:T,scene,camera,renderer,controls}=ctx;
  // Evaluate polynomial weights that sum to one.
  const a=new T.Vector3(-4,0,0),b=new T.Vector3(0,4,0),c=new T.Vector3(4,0,0),f=u=>a.clone().multiplyScalar((1-u)**2).addScaledVector(b,2*u*(1-u)).addScaledVector(c,u*u);line(T,scene,[a,b,c],0xb68d54);line(T,scene,Array.from({length:101},(_,i)=>f(i/100)));const m=ball(T,scene,.3),p=panel('Bézier'),u=slider(p,'t',0,1,.5,.01);return()=>m.position.copy(f(+u.value));
}
